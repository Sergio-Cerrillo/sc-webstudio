"use client"

import { useEffect, useMemo } from "react"
import { Canvas, useThree } from "@react-three/fiber"
import { Environment, Html, Lightformer } from "@react-three/drei"
import * as THREE from "three"
import { courtBounds, courtNumber, type CourtConfig } from "./court-config"
import { buildModel, corridorMaterial, PadelCourt3D, TennisCourt3D } from "./court-model"
import { CourtInteractionController } from "./court-interaction-controller"

export interface SceneProps {
  config: CourtConfig
  active: number | null
  visible: boolean
  reducedMotion: boolean
  allowOrbit: boolean
  onHover: (index: number | null) => void
  onSelect: (index: number | null) => void
  onReady: () => void
  onFailure: () => void
}

function SceneContent(props: SceneProps) {
  const { config, active, visible, reducedMotion, onReady, onFailure } = props
  const gl = useThree((state) => state.gl)
  const model = useMemo(() => buildModel(config), [config])
  const { left, right, front, back, center } = useMemo(() => courtBounds(config), [config])
  const Court = config.sport === "padel" ? PadelCourt3D : TennisCourt3D

  useEffect(() => () => {
    model.netGeometry.dispose()
    model.wireGeometry.dispose()
  }, [model])

  useEffect(() => {
    const canvas = gl.domElement
    const lost = (event: Event) => {
      event.preventDefault()
      // The loss event is also dispatched when R3F intentionally retires its renderer.
      onFailure()
    }
    canvas.addEventListener("webglcontextlost", lost)
    onReady()
    return () => canvas.removeEventListener("webglcontextlost", lost)
  }, [gl, onReady, onFailure])

  return <>
    <color attach="background" args={["#090a0b"]} />
    <hemisphereLight args={["#ecded2", "#2e3b4e", config.lighting.ambient]} />
    <directionalLight color="#ffe7cc" position={[-27, 38, 21]} intensity={config.lighting.key} />
    <directionalLight color="#ccdcf3" position={[16, 19, -25]} intensity={0.65} />
    <Environment resolution={64} frames={1} environmentIntensity={0.45}>
      <Lightformer color="#fff4e7" intensity={2} position={[-6, 8, 4]} rotation={[Math.PI / 2, 0, 0]} scale={[11, 3]} />
      <Lightformer color="#dce8f8" intensity={1.4} position={[3, 5, -8]} rotation={[0, 0, 0]} scale={[12, 4]} />
    </Environment>
    <mesh position={[center[0], -0.36, center[2]]}>
      <boxGeometry args={[right - left, 0.27, back - front]} />
      <primitive object={corridorMaterial} attach="material" />
    </mesh>
    {config.positions.map((position, index) =>
      <Court key={index} config={config} model={model} position={position} index={index} active={active === index}
        dimmed={active !== null && active !== index} reducedMotion={reducedMotion} visible={visible} />
    )}
    {active !== null && <Html center wrapperClass="court-visualization-label-anchor" position={[
      config.positions[active][0],
      config.positions[active][1] + config.height * 0.68,
      config.positions[active][2],
    ]} zIndexRange={[2, 1]} style={{ pointerEvents: "none" }}>
      <span className="court-visualization-label">PISTA {courtNumber(active)}</span>
    </Html>}
    <CourtInteractionController {...props} />
  </>
}

export default function CourtScene(props: SceneProps) {
  return <Canvas aria-hidden="true" orthographic camera={{ near: 0.1, far: 350 }}
    gl={{ alpha: false, antialias: true, powerPreference: "low-power" }}
    dpr={[1, 1.5]} frameloop={props.visible ? "demand" : "never"}
    onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.03 }}
    fallback={null}>
    <SceneContent {...props} />
  </Canvas>
}
