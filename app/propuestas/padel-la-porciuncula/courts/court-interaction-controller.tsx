import { useEffect, useLayoutEffect, useMemo, useRef } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"
import { courtBounds, type CourtConfig } from "./court-config"

interface InteractionProps {
  config: CourtConfig
  active: number | null
  visible: boolean
  reducedMotion: boolean
  allowOrbit: boolean
  onHover: (index: number | null) => void
  onSelect: (index: number | null) => void
}

export function CourtInteractionController({ config, active, visible, reducedMotion, allowOrbit, onHover, onSelect }: InteractionProps) {
  const { camera, gl, size, invalidate } = useThree()
  const ortho = camera as THREE.OrthographicCamera
  const bounds = useMemo(() => courtBounds(config), [config])
  const center = useMemo(() => new THREE.Vector3(...bounds.center), [bounds])
  const direction = useMemo(() => new THREE.Vector3(...config.camera).normalize(), [config])
  const motion = useMemo(() => ({
    cursor: new THREE.Vector2(),
    orbit: 0,
    currentOrbit: 0,
    currentElevation: 0,
    focus: center.clone(),
    target: center.clone(),
    offset: new THREE.Vector3(),
  }), [center])
  const drag = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null)

  useLayoutEffect(() => {
    ortho.position.copy(center).addScaledVector(direction, 130)
    ortho.lookAt(center)
    ortho.updateMatrixWorld()
    const projected = new THREE.Vector3()
    let width = 0
    let height = 0
    for (const x of [bounds.left, bounds.right]) {
      for (const z of [bounds.front, bounds.back]) {
        for (const y of [-0.3, config.height]) {
          projected.set(x, y, z).applyMatrix4(ortho.matrixWorldInverse)
          width = Math.max(width, Math.abs(projected.x))
          height = Math.max(height, Math.abs(projected.y))
        }
      }
    }
    ortho.zoom = Math.min(size.width / (2 * width), size.height / (2 * height)) * 0.96
    ortho.updateProjectionMatrix()
    invalidate()
  }, [bounds, center, config.height, direction, invalidate, ortho, size.width, size.height])

  useEffect(() => {
    const canvas = gl.domElement
    const raycaster = new THREE.Raycaster()
    const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.035)
    const point = new THREE.Vector3()
    const pick = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const y = 1 - ((event.clientY - rect.top) / rect.height) * 2
      raycaster.setFromCamera(new THREE.Vector2(x, y), ortho)
      if (!raycaster.ray.intersectPlane(ground, point)) return null
      const apron = config.sport === "tennis" ? config.apron : 0
      const index = config.positions.findIndex(([cx, , cz]) =>
        Math.abs(point.x - cx) <= config.width / 2 + apron &&
        Math.abs(point.z - cz) <= config.length / 2 + apron)
      return index < 0 ? null : index
    }

    const reset = () => {
      drag.current = null
      motion.orbit = 0
      motion.cursor.set(0, 0)
      canvas.style.cursor = ""
      onHover(null)
      invalidate()
    }
    const down = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return
      drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false }
      if (event.pointerType === "mouse" && allowOrbit && !reducedMotion) {
        canvas.setPointerCapture(event.pointerId)
      }
    }
    const move = (event: PointerEvent) => {
      if (!event.isPrimary || event.pointerType !== "mouse") return
      const gesture = drag.current
      if (gesture && gesture.id === event.pointerId) {
        const dx = event.clientX - gesture.x
        const dy = event.clientY - gesture.y
        gesture.moved ||= Math.hypot(dx, dy) > 5
        if (gesture.moved && allowOrbit && !reducedMotion) {
          motion.orbit = THREE.MathUtils.clamp(dx * 0.0014, -0.13, 0.13)
          canvas.style.cursor = "grabbing"
          invalidate()
          return
        }
      }
      const hit = pick(event)
      const rect = canvas.getBoundingClientRect()
      motion.cursor.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        ((event.clientY - rect.top) / rect.height) * 2 - 1,
      )
      onHover(hit)
      canvas.style.cursor = hit === null ? "" : "pointer"
      invalidate()
    }
    const up = (event: PointerEvent) => {
      const gesture = drag.current
      if (gesture?.id !== event.pointerId) return
      const moved = gesture.moved || Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 5
      const hit = pick(event)
      reset()
      if (event.pointerType === "mouse") {
        const rect = canvas.getBoundingClientRect()
        if (event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom) {
          onHover(hit)
          canvas.style.cursor = hit === null ? "" : "pointer"
        }
      }
      if (!moved && hit !== null) onSelect(hit)
    }
    if (!visible) { reset(); return }
    canvas.addEventListener("pointerdown", down)
    canvas.addEventListener("pointermove", move)
    canvas.addEventListener("pointerup", up)
    canvas.addEventListener("pointerleave", reset)
    canvas.addEventListener("pointercancel", reset)
    return () => {
      canvas.removeEventListener("pointerdown", down)
      canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("pointerup", up)
      canvas.removeEventListener("pointerleave", reset)
      canvas.removeEventListener("pointercancel", reset)
      reset()
    }
  }, [allowOrbit, config, gl, invalidate, motion, onHover, onSelect, ortho, reducedMotion, visible])

  const upAxis = useMemo(() => new THREE.Vector3(0, 1, 0), [])
  useFrame((_, delta) => {
    motion.target.copy(center)
    if (!reducedMotion && active !== null) {
      const [x, , z] = config.positions[active]
      motion.target.x += (x - center.x) * 0.042
      motion.target.z += (z - center.z) * 0.042
    }
    const orbit = reducedMotion ? 0 : motion.orbit + motion.cursor.x * 0.022
    const elevation = reducedMotion ? 0 : motion.cursor.y * 1.15
    const step = reducedMotion ? 1 : 1 - Math.exp(-7 * Math.min(delta, 0.05))
    motion.focus.lerp(motion.target, step)
    motion.currentOrbit = THREE.MathUtils.lerp(motion.currentOrbit, orbit, step)
    motion.offset.copy(direction).applyAxisAngle(upAxis, motion.currentOrbit).multiplyScalar(130)
    motion.currentElevation = THREE.MathUtils.lerp(motion.currentElevation, elevation, step)
    motion.offset.y += motion.currentElevation
    ortho.position.copy(motion.focus).add(motion.offset)
    ortho.lookAt(motion.focus)

    if (visible && (motion.focus.distanceToSquared(motion.target) > 0.00005 || Math.abs(motion.currentOrbit - orbit) > 0.00005 || Math.abs(motion.currentElevation - elevation) > 0.002)) {
      invalidate()
    }
  })
  return null
}
