import { useLayoutEffect, useMemo, useRef } from "react"
import { useThree } from "@react-three/fiber"
import gsap from "gsap"
import * as THREE from "three"
import type { CourtConfig, Vector } from "./court-config"

type Box = { position: Vector; size: Vector; tilt?: number }
type Segment = [Vector, Vector]

const box = new THREE.BoxGeometry()
const plane = new THREE.PlaneGeometry()
const pedestal = new THREE.MeshStandardMaterial({ color: "#16191c", roughness: 0.98 })
const metal = new THREE.MeshStandardMaterial({ color: "#333a41", metalness: 0.42, roughness: 0.58 })
const fence = new THREE.LineBasicMaterial({ color: "#788595", transparent: true, opacity: 0.25, depthWrite: false })
const net = new THREE.LineBasicMaterial({ color: "#111820", transparent: true, opacity: 0.88, depthWrite: false })
const tape = new THREE.MeshStandardMaterial({ color: "#b9bfc4", roughness: 0.8 })

function texture(size: number, pixel: (x: number, y: number) => number[], color = false) {
  const data = new Uint8Array(size * size * 4)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) data.set(pixel(x, y), (x + y * size) * 4)
  }
  const map = new THREE.DataTexture(data, size, size)
  map.magFilter = THREE.LinearFilter
  map.minFilter = THREE.LinearMipmapLinearFilter
  map.generateMipmaps = true
  if (color) map.colorSpace = THREE.SRGBColorSpace
  map.needsUpdate = true
  return map
}

const grass = texture(128, (x, y) => {
  const grain = 215 + ((Math.imul(x + 137, y + 219) ^ Math.imul(x + y + 41, 4441)) & 31)
  return [grain, grain, grain, 255]
}, true)
grass.wrapS = grass.wrapT = THREE.RepeatWrapping
grass.repeat.set(18, 30)
grass.anisotropy = 4

export const corridorMaterial = new THREE.MeshStandardMaterial({ color: "#171819", roughness: 1, map: grass })

const contact = texture(64, (x, y) => {
  const edge = Math.max(Math.abs(x / 31.5 - 1), Math.abs(y / 31.5 - 1))
  return [0, 0, 0, Math.round(200 * (1 - THREE.MathUtils.smoothstep(edge, 0.62, 1)))]
})
const shadow = new THREE.MeshBasicMaterial({ map: contact, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 })

// Bake the four overlapping floodlight beams into one neutral light pool per court.
const flood = texture(128, (x, y) => {
  const u = x / 127
  const v = y / 127
  let intensity = 0
  for (const [px, py] of [[0.24, 0.28], [0.76, 0.28], [0.24, 0.72], [0.76, 0.72]]) {
    intensity += Math.exp(-(((u - px) / 0.37) ** 2 + ((v - py) / 0.29) ** 2) * 1.7)
  }
  const edge = THREE.MathUtils.smoothstep(Math.min(u, 1 - u, v, 1 - v), 0, 0.12)
  return [170, 193, 229, Math.round(Math.min(intensity * 0.81, 1) * edge * 255)]
}, true)

function segmentsGeometry(segments: Segment[]) {
  return new THREE.BufferGeometry().setAttribute("position",
    new THREE.Float32BufferAttribute(segments.flat(2), 3))
}

function gridLines(target: Segment[], alongX: boolean, start: number, end: number, constant: number, bottom: number, top: number, spacing: number) {
  const point = (n: number, y: number): Vector => alongX ? [n, y, constant] : [constant, y, n]
  const columns = Math.ceil((end - start) / spacing)
  const rows = Math.ceil((top - bottom) / spacing)
  for (let i = 0; i <= columns; i++) {
    const n = THREE.MathUtils.lerp(start, end, i / columns)
    target.push([point(n, bottom), point(n, top)])
  }
  for (let i = 0; i <= rows; i++) {
    const y = THREE.MathUtils.lerp(bottom, top, i / rows)
    target.push([point(start, y), point(end, y)])
  }
}

export function buildModel(config: CourtConfig) {
  const { width, length, apron, height, sport, markings } = config
  const w = width / 2
  const l = length / 2
  const frames: Box[] = []
  const panes: Box[] = []
  const lamps: Box[] = []
  const wire: Segment[] = []
  const netWire: Segment[] = []
  const padel = sport === "padel"
  const netHalf = w + (padel ? 0 : 0.914)
  const netHeight = padel ? 0.92 : 1.07
  const sag = padel ? 0.04 : 0.156
  const meshBottom = 0.09
  const heightAt = (x: number) => netHeight - sag * (1 - (x / netHalf) ** 2)
  const netColumns = Math.ceil(2 * netHalf / 0.14)
  const netRows = Math.ceil((netHeight - meshBottom) / 0.14)
  for (let index = 0; index <= netColumns; index++) {
    const x = THREE.MathUtils.lerp(-netHalf, netHalf, index / netColumns)
    netWire.push([[x, meshBottom, 0], [x, heightAt(x) - 0.035, 0]])
  }

  // Subdivide the horizontal strands to follow the same curve as the tape.
  const netTape: Box[] = []
  const tapeSegments = 12
  for (let index = 0; index < tapeSegments; index++) {
    const a = -netHalf + 2 * netHalf * index / tapeSegments
    const b = -netHalf + 2 * netHalf * (index + 1) / tapeSegments
    const tilt = Math.atan2(heightAt(b) - heightAt(a), b - a)
    netTape.push({
      position: [(a + b) / 2, (heightAt(a) + heightAt(b)) / 2 - 0.024, 0],
      size: [Math.hypot(b - a, heightAt(b) - heightAt(a)) + 0.006, 0.048, 0.052],
      tilt,
    })
    for (let row = 0; row <= netRows; row++) {
      const t = row / netRows
      netWire.push([[a, THREE.MathUtils.lerp(meshBottom, heightAt(a) - 0.035, t), 0],
        [b, THREE.MathUtils.lerp(meshBottom, heightAt(b) - 0.035, t), 0]])
    }
  }

  for (const side of [-1, 1]) {
    const postX = side * (w + 0.15)
    const postY = height - 0.23
    frames.push({ position: [side * netHalf, netHeight / 2, 0], size: [0.11, netHeight, 0.11] })
    for (const end of [-1, 1]) {
      const z = end * l * 0.59
      frames.push(
        { position: [postX, postY / 2, z], size: [0.15, postY, 0.15] },
        { position: [postX - side * 0.35, postY, z], size: [0.82, 0.16, 0.19] },
        { position: [postX - side * 0.65, postY - 0.07, z], size: [0.58, 0.24, 0.87], tilt: -side * 0.4 },
      )
      lamps.push({ position: [postX - side * 0.7, postY - 0.19, z], size: [0.49, 0.055, 0.73], tilt: -side * 0.4 })
    }
    if (!padel) continue

    for (let x = -w; x <= w + 0.001; x += width / 5) {
      frames.push({ position: [x, 2, side * l], size: [0.085, 4, 0.085] })
    }
    for (const y of [0.14, 3.04, 4]) {
      frames.push({ position: [0, y, side * l], size: [width, 0.075, 0.075] })
    }
    panes.push({ position: [0, 1.57, side * l], size: [width, 2.89, 0.032] })
    gridLines(wire, true, -w, w, side * l, 3.08, 3.98, 0.16)

    for (let index = 0; index <= 10; index++) {
      const z = -l + index * length / 10
      const glassHeight = index <= 1 || index >= 9 ? 3 : 2
      frames.push({ position: [side * w, glassHeight / 2, z], size: [0.075, glassHeight, 0.075] })
      if (index === 10) continue
      const next = z + length / 10
      const center = (z + next) / 2
      const panelHeight = index === 0 || index === 9 ? 3 : 2
      const opening = index === 5
      frames.push({ position: [side * w, panelHeight, center], size: [0.08, 0.075, next - z] })
      const wallTop = index === 0 || index === 9 ? 4 : 3
      frames.push({ position: [side * w, wallTop, center], size: [0.065, 0.065, next - z] })
      gridLines(wire, false, z, next, side * w, panelHeight + 0.04, wallTop, 0.16)
      if (opening) continue
      if (index <= 1 || index >= 8) {
        panes.push({ position: [side * w, panelHeight / 2 + 0.04, center], size: [0.032, panelHeight - 0.12, next - z - 0.06] })
      } else {
        gridLines(wire, false, z, next, side * w, 0.12, panelHeight, 0.16)
      }
    }
  }

  return {
    frames, panes, lamps,
    markings: markings.map(([x, z, span, run]): Box => ({ position: [x, 0.038, z], size: [span, 0.012, run] })),
    base: [width + apron * 2, 0.21, length + apron * 2] as Vector,
    netTape,
    wireGeometry: segmentsGeometry(wire),
    netGeometry: segmentsGeometry(netWire),
  }
}

function Boxes({ parts, material }: { parts: Box[]; material: THREE.Material }) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  useLayoutEffect(() => {
    const transform = new THREE.Object3D()
    parts.forEach(({ position, size, tilt }, index) => {
      transform.position.set(...position)
      transform.scale.set(...size)
      transform.rotation.z = tilt ?? 0
      transform.updateMatrix()
      mesh.current?.setMatrixAt(index, transform.matrix)
    })
    if (mesh.current) {
      mesh.current.instanceMatrix.needsUpdate = true
      mesh.current.computeBoundingSphere()
    }
  }, [parts])
  if (!parts.length) return null
  return <instancedMesh ref={mesh} args={[box, material, parts.length]} dispose={null} />
}

export interface CourtProps {
  config: CourtConfig
  model: ReturnType<typeof buildModel>
  position: Vector
  index: number
  active: boolean
  dimmed: boolean
  reducedMotion: boolean
  visible: boolean
}

function CourtModel({ config, model, position, index, active, dimmed, reducedMotion, visible, outdoor }: CourtProps & { outdoor: boolean }) {
  const invalidate = useThree((state) => state.invalidate)
  const pool = useRef<THREE.Mesh>(null)
  const animation = useRef({ light: 0, dim: 0, reveal: 0 })
  const materials = useMemo(() => ({
    surface: new THREE.MeshStandardMaterial({ color: config.surface, map: outdoor ? null : grass, roughness: 0.98 }),
    markings: new THREE.MeshStandardMaterial({ color: "#d0d5db", roughness: 0.88, emissive: "#c5d6ef", emissiveIntensity: 0 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: "#a9c5db", metalness: 0.55, roughness: 0.19, clearcoat: 0.8,
      emissive: "#adbed0", emissiveIntensity: 0, envMapIntensity: 0.65, transparent: true, opacity: 0.14, depthWrite: false,
    }),
    lamp: new THREE.MeshStandardMaterial({ color: "#6d7886", emissive: "#eaf2ff", emissiveIntensity: 0.06 }),
    pool: new THREE.MeshBasicMaterial({
      map: flood, color: "#dce6f8", transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    }),
  }), [config.surface, outdoor])

  useLayoutEffect(() => () => {
    Object.values(materials).forEach((material) => material.dispose())
  }, [materials])

  useLayoutEffect(() => {
    if (!visible) return
    const values = animation.current
    const baseColor = new THREE.Color(config.surface)
    const marksColor = new THREE.Color("#d0d5db")
    const update = () => {
      const { light, dim, reveal } = values
      const brightness = (0.25 + 0.75 * reveal) * (1 - dim * config.lighting.dim)
      materials.surface.color.copy(baseColor).multiplyScalar(brightness * (1 + light * (outdoor ? 0.08 : 0.34)))
      materials.markings.color.copy(marksColor).multiplyScalar(brightness)
      materials.markings.emissiveIntensity = light * 0.24
      materials.glass.opacity = 0.13 + light * 0.10
      materials.glass.emissiveIntensity = light * 0.08
      materials.glass.envMapIntensity = 0.65 + light * 0.55
      materials.lamp.emissiveIntensity = 0.06 + light * 1.75
      materials.pool.opacity = light * config.lighting.flood
      if (pool.current) pool.current.visible = materials.pool.opacity > 0.001
      invalidate()
    }
    const duration = reducedMotion ? 0 : 0.4
    const lighting = gsap.to(values, { light: Number(active), dim: Number(dimmed), duration, ease: "sine.inOut", onUpdate: update })
    const entrance = gsap.to(values, {
      reveal: 1, duration: reducedMotion ? 0 : 0.65,
      delay: reducedMotion || values.reveal > 0 ? 0 : index * 0.055,
      ease: "power2.out", onUpdate: update,
    })
    update()
    return () => { lighting.kill(); entrance.kill() }
  }, [active, dimmed, config, index, invalidate, materials, outdoor, reducedMotion, visible])

  return <group position={position} dispose={null}>
    <mesh geometry={plane} material={shadow} rotation-x={-Math.PI / 2} position-y={-0.218} scale={[model.base[0] + 3, model.base[2] + 3, 1]} />
    <mesh geometry={box} material={pedestal} position-y={-0.105} scale={model.base} />
    <mesh geometry={plane} material={materials.surface} rotation-x={-Math.PI / 2} position-y={0.018}
      scale={outdoor ? [model.base[0] - 0.16, model.base[2] - 0.16, 1] : [config.width, config.length, 1]} />
    <mesh ref={pool} geometry={plane} material={materials.pool} rotation-x={-Math.PI / 2} position-y={0.024}
      scale={[outdoor ? model.base[0] - 0.18 : config.width, outdoor ? model.base[2] - 0.18 : config.length, 1]} />
    <Boxes parts={model.markings} material={materials.markings} />
    <Boxes parts={model.frames} material={metal} />
    <Boxes parts={model.panes} material={materials.glass} />
    <Boxes parts={model.lamps} material={materials.lamp} />
    {model.panes.length > 0 && <lineSegments geometry={model.wireGeometry} material={fence} />}
    <lineSegments geometry={model.netGeometry} material={net} />
    <Boxes parts={model.netTape} material={tape} />
  </group>
}

export function PadelCourt3D(props: CourtProps) {
  return <CourtModel {...props} outdoor={false} />
}

export function TennisCourt3D(props: CourtProps) {
  return <CourtModel {...props} outdoor />
}
