"use client"

import { Component, useCallback, useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from "react"
import dynamic from "next/dynamic"
import { ArrowDown } from "lucide-react"
import { courtBounds, courtConfigs, courtNumber, type CourtConfig, type CourtSport, type Vector } from "./court-config"
import "./courts.css"

const CourtScene = dynamic(() => import("./court-scene"), { ssr: false })

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onFailure() }
  render() { return this.state.failed ? null : this.props.children }
}

function StaticCourts({ config, active }: { config: CourtConfig; active: number | null }) {
  const { left, right, front, back, center } = courtBounds(config)
  const [dx, dy, dz] = config.camera
  const heading = Math.hypot(dx, dz)
  const elevation = Math.hypot(heading, dy)
  const project = ([x, y, z]: Vector) => [
    (x - center[0]) * dz / heading - (z - center[2]) * dx / heading,
    ((x - center[0]) * dx + (z - center[2]) * dz) * dy / (heading * elevation) - y * heading / elevation,
  ]
  const points = (vertices: Vector[]) => vertices.map((vertex) => project(vertex).join(",")).join(" ")
  const rectangle = (x: number, z: number, width: number, length: number, y = 0): Vector[] => [
    [x - width / 2, y, z - length / 2], [x + width / 2, y, z - length / 2],
    [x + width / 2, y, z + length / 2], [x - width / 2, y, z + length / 2],
  ]
  const base = rectangle(center[0], center[2], right - left, back - front, -0.3)
  const frame = [...base, ...base.map(([x, , z]): Vector => [x, config.height, z])].map(project)
  const xs = frame.map(([x]) => x)
  const ys = frame.map(([, y]) => y)
  const viewBox = [Math.min(...xs) - 1, Math.min(...ys) - 1, Math.max(...xs) - Math.min(...xs) + 2, Math.max(...ys) - Math.min(...ys) + 2]
  const padel = config.sport === "padel"
  return <svg className="court-visualization-static" viewBox={viewBox.join(" ")} role="img"
    aria-label={`Vista de las ${config.positions.length} pistas de ${padel ? "pádel" : "tenis"}`}>
    <polygon points={points(base)} fill="#181a1c" stroke="#26282b" strokeWidth="0.22" />
    {config.positions.map(([x, , z], index) => {
      const corners = rectangle(x, z, config.width, config.length)
      const width = config.width + (padel ? 0 : config.apron * 2)
      const length = config.length + (padel ? 0 : config.apron * 2)
      const [lx, ly] = project([x, config.height * 0.64, z])
      return <g key={index} opacity={active === null || active === index ? 1 : 0.72}>
        <polygon points={points(rectangle(x, z, width + 0.5, length + 0.5, -0.12))} fill="#090a0d" />
        <polygon points={points(rectangle(x, z, width, length))}
          fill={active === index ? (padel ? "#2965c2" : "#404348") : config.surface} />
        {config.markings.map(([mx, mz, span, run], line) =>
          <polygon key={line} points={points(rectangle(x + mx, z + mz, span, run))}
            fill="#edf1f8" stroke="#d1d8e6" strokeWidth="0.045" />)}
        <polygon points={points([[x - config.width / 2, 0, z], [x + config.width / 2, 0, z],
          [x + config.width / 2, 0.92, z], [x - config.width / 2, 0.92, z]])}
          fill="#10151c" fillOpacity="0.72" stroke="#9099a2" strokeWidth="0.08" />
        {padel && <>
          <polygon points={points(corners.map(([cx, , cz]) => [cx, 2.45, cz]))} fill="#b9d1ef" fillOpacity="0.055" stroke="#748091" strokeWidth="0.12" />
          {corners.map(([cx, , cz], corner) => <polyline key={corner} points={points([[cx, 0, cz], [cx, 2.45, cz]])}
            fill="none" stroke="#778495" strokeWidth="0.13" />)}
        </>}
        {active === index && <text x={lx} y={ly} textAnchor="middle" fill="#ffffff" stroke="#0a0b0c"
          strokeWidth="0.55" paintOrder="stroke" fontSize="2.1" fontWeight="700">PISTA {courtNumber(index)}</text>}
      </g>
    })}
  </svg>
}

function scrollToBooking(event: MouseEvent<HTMLAnchorElement>, target: string, reducedMotion: boolean) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const booking = document.getElementById(target)
  if (!booking) return
  event.preventDefault()
  booking.focus({ preventScroll: true })
  booking.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" })
}

export function CourtVisualization({ sport, bookingTarget, allowOrbit = true, config = courtConfigs[sport] }: {
  sport: CourtSport
  bookingTarget: string
  allowOrbit?: boolean
  config?: CourtConfig
}) {
  const heading = useId()
  const viewport = useRef<HTMLDivElement>(null)
  const section = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(true)
  const [hovered, setHovered] = useState<number | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const active = selected ?? hovered
  const markReady = useCallback(() => setReady(true), [])
  const markFailed = useCallback(() => setFailed(true), [])

  useEffect(() => {
    const node = viewport.current
    if (!node) return
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updatePreference = () => setReducedMotion(media.matches)
    updatePreference()
    media.addEventListener("change", updatePreference)
    if (!("IntersectionObserver" in window)) {
      return () => media.removeEventListener("change", updatePreference)
    }
    let checked = false
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (!entry.isIntersecting || checked) return
      checked = true
      try {
        const context = document.createElement("canvas").getContext("webgl2")
        if (context) {
          context.getExtension("WEBGL_lose_context")?.loseContext()
          setEnabled(true)
        }
      } catch {
        // The procedural static view stays available when the renderer cannot start.
      }
    }, { threshold: 0.01 })
    observer.observe(node)
    return () => {
      observer.disconnect()
      media.removeEventListener("change", updatePreference)
    }
  }, [])

  useEffect(() => {
    if (selected === null) return
    const clearOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !section.current?.contains(event.target)) setSelected(null)
    }
    const clearOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setSelected(null); setHovered(null) }
    }
    document.addEventListener("pointerdown", clearOutside)
    document.addEventListener("keydown", clearOnEscape)
    return () => {
      document.removeEventListener("pointerdown", clearOutside)
      document.removeEventListener("keydown", clearOnEscape)
    }
  }, [selected])

  return <section ref={section} className="court-visualization" aria-labelledby={heading}>
    <header className="court-visualization-heading">
      <h2 id={heading}>{sport === "padel" ? "Pistas de pádel" : "Pistas de tenis"}</h2>
      <a className="button button-lime" href={`#${bookingTarget}`}
        onClick={(event) => scrollToBooking(event, bookingTarget, reducedMotion)}>Ir a reservas <ArrowDown size={16} aria-hidden="true" /></a>
    </header>
    <div ref={viewport} className="court-visualization-viewport">
      {(!ready || failed) && <StaticCourts config={config} active={active} />}
      {enabled && !failed && <SceneBoundary onFailure={markFailed}>
        <div className="court-visualization-canvas" data-ready={ready}>
          <CourtScene config={config} active={active} visible={visible} reducedMotion={reducedMotion} allowOrbit={allowOrbit}
            onHover={setHovered} onSelect={setSelected} onReady={markReady} onFailure={markFailed} />
        </div>
      </SceneBoundary>}
    </div>
    <div className="court-visualization-controls">
      <label>Iluminar pista
        <select value={selected ?? ""} onChange={(event) => {
          setHovered(null)
          setSelected(event.target.value === "" ? null : Number(event.target.value))
        }}>
          <option value="">Todas las pistas</option>
          {config.positions.map((_, index) => <option key={index} value={index}>Pista {courtNumber(index)}</option>)}
        </select>
      </label>
    </div>
  </section>
}
