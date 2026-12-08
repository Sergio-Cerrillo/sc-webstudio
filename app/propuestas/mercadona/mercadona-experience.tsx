"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import MercadonaLandings, { FinalSection } from "./mercadona-landings"

const explosionEnd = 3.5

export default function MercadonaExperience() {
  const root = useRef<HTMLElement>(null)
  const introRef = useRef<HTMLDivElement>(null)
  const middleRef = useRef<HTMLDivElement>(null)
  const outroRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLVideoElement>(null)
  const purchaseRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scene = root.current
    const hero = heroRef.current
    const purchase = purchaseRef.current
    const intro = introRef.current
    const middle = middleRef.current
    const outro = outroRef.current
    if (!scene || !hero || !intro || !middle || !outro || !purchase) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const videoShell = hero.parentElement!
    const stage = scene.querySelector<HTMLElement>(".mc-stage")!
    let frame = 0
    let disposed = false
    const clamp = (value: number) => Math.min(1, Math.max(0, value))

    const seek = (time: number) => {
      if (hero.readyState < 2 || hero.seeking || !Number.isFinite(hero.duration)) return
      const target = Math.min(Math.max(0, hero.duration - 1 / 24), time)
      if (Math.abs(hero.currentTime - target) > 0.02) hero.currentTime = target
    }
    const update = () => {
      frame = 0
      if (disposed) return
      if (reduced.matches) {
        stage.removeAttribute("inert")
        stage.removeAttribute("aria-hidden")
        seek(0)
        return
      }
      const videoBottom = Math.min(stage.clientHeight, videoShell.offsetTop + videoShell.offsetHeight)
      const opening = intro.getBoundingClientRect()
      const interlude = middle.getBoundingClientRect()
      const closing = outro.getBoundingClientRect()
      const purchaseTop = purchase.getBoundingClientRect().top
      // Keep advancing while the next section slides over the sticky video.
      const openingProgress = clamp(-opening.top / Math.max(1, interlude.top - opening.top))
      const closingProgress = clamp((videoBottom - closing.top) / Math.max(1, videoBottom + purchaseTop - closing.top))
      const isClosing = closing.top < videoBottom
      // The maximum scroll position may round the section's top to a fraction of a pixel.
      const covered = (interlude.top <= 1 && !isClosing) || purchaseTop <= 1
      const duration = Number.isFinite(hero.duration) ? hero.duration : 0
      const splitTime = Math.min(explosionEnd, duration)
      // Hold the same frame through the editorial sections in either direction.
      const time = isClosing
        ? splitTime + (duration - splitTime) * closingProgress
        : splitTime * openingProgress
      const progress = duration > 0 ? time / duration : 0
      scene.dataset.videoHidden = String(covered)
      scene.style.setProperty("--mc-video-scale", String(1.025 - progress * 0.025))
      stage.setAttribute("aria-hidden", String(covered))
      stage.toggleAttribute("inert", covered)
      seek(time)
    }
    const schedule = () => { if (!frame && !disposed) frame = requestAnimationFrame(update) }
    const imageReady = () => { ScrollTrigger.refresh(); schedule() }
    const images = Array.from(scene.querySelectorAll("img"))
    images.forEach((image) => image.addEventListener("load", imageReady))
    const videoEvents = ["loadeddata", "seeked", "durationchange"]
    hero.pause()
    videoEvents.forEach((event) => hero.addEventListener(event, schedule))
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    window.addEventListener("pageshow", schedule)
    reduced.addEventListener("change", schedule)
    ScrollTrigger.addEventListener("refresh", schedule)
    const observer = new ResizeObserver(schedule)
    observer.observe(middle)
    schedule()
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      images.forEach((image) => image.removeEventListener("load", imageReady))
      videoEvents.forEach((event) => hero.removeEventListener(event, schedule))
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      window.removeEventListener("pageshow", schedule)
      reduced.removeEventListener("change", schedule)
      ScrollTrigger.removeEventListener("refresh", schedule)
    }
  }, [])

  return <main className="mc-experience" ref={root} id="mc-inicio">
    <h1 className="sr-only">Mercadona · Lo bueno de cada día</h1>
    <header className="mc-hero-header">
      <a className="mc-hero-brand" href="#mc-inicio" aria-label="Mercadona, volver al inicio">
        <Image src="/propuestas/mercadona/logo-mercadona.png" alt="" width={48} height={48} unoptimized />
      </a>
      <nav aria-label="Navegación principal">
        <a href="#frescos">Frescos</a>
        <a href="#productos">Productos</a>
        <a href="#esencia">Nuestra esencia</a>
        <a className="mc-hero-shop" href="#mc-online">Compra online <ArrowUpRight size={14} aria-hidden="true" /></a>
      </nav>
    </header>
    <div className="mc-stage">
      <div className="mc-video-shell">
        <video className="mc-video mc-hero-video" ref={heroRef} src="/propuestas/mercadona/hero.mp4" poster="/propuestas/mercadona/hero-portada.jpg" muted playsInline preload="auto" disablePictureInPicture aria-hidden="true" />
      </div>
      <p className="sr-only">Concepto de diseño independiente de SC WebStudio, sin afiliación con Mercadona ni compra real. La animación de la portada se retoma antes del cierre de compra online.</p>
    </div>
    <div className="mc-video-run mc-intro-run" ref={introRef} aria-hidden="true" />
    <div className="mc-interlude" ref={middleRef}><MercadonaLandings /></div>
    <div className="mc-video-run mc-outro-run" ref={outroRef} id="mc-online" aria-label="Tu compra online" />
    <div className="mc-purchase" ref={purchaseRef}><FinalSection /></div>
  </main>
}
