"use client"

import { useEffect, useRef, type CSSProperties } from "react"
import { ArrowDown, ArrowUpRight, CalendarDays, Users, MapPin } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const destinations = [
  { name: "Roma", fare: "19,99", slug: "roma" },
  { name: "París", fare: "24,99", slug: "paris" },
  { name: "Londres", fare: "21,99", slug: "londres" },
  { name: "Lisboa", fare: "18,99", slug: "lisboa" },
  { name: "Barcelona", fare: "22,99", slug: "barcelona" },
  { name: "Ámsterdam", fare: "20,99", slug: "amsterdam" },
]

function FlightBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    let frame = 0
    let disposed = false

    // Seek only after the previous frame is decoded. Fast scrolling always
    // resolves to the latest position, including when scrolling backwards.
    const syncFrame = () => {
      frame = 0
      if (disposed || video.readyState < 2 || video.seeking || !Number.isFinite(video.duration)) return
      const distance = document.documentElement.scrollHeight - window.innerHeight
      const progress = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0
      const target = progress * video.duration
      if (Math.abs(video.currentTime - target) > 0.001) video.currentTime = target
    }
    const schedule = () => {
      if (!frame && !disposed) frame = requestAnimationFrame(syncFrame)
    }
    video.pause()
    video.addEventListener('loadeddata', schedule)
    video.addEventListener('durationchange', schedule)
    video.addEventListener('seeked', schedule)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    ScrollTrigger.addEventListener('refresh', schedule)
    schedule()
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      video.removeEventListener('loadeddata', schedule)
      video.removeEventListener('durationchange', schedule)
      video.removeEventListener('seeked', schedule)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      ScrollTrigger.removeEventListener('refresh', schedule)
    }
  }, [])

  return <div className="flight-background" aria-hidden="true">
    <video ref={videoRef} src="/propuestas/ryanair/avion-volando.mp4"
      muted playsInline preload="auto" disablePictureInPicture />
  </div>
}


function Navigation() {
  return <header className="site-nav">
    <a className="brand-mark" href="#top" aria-label="Ryanair, inicio de la propuesta"><span className="brand-symbol" aria-hidden="true">✦</span>Ryanair</a>
    <nav aria-label="Navegación principal"><a className="nav-destinations" href="#destinations">Destinos</a><a className="nav-cta" href="#arrival">Reserva tu vuelo <ArrowUpRight size={18} /></a></nav>
  </header>
}

function HeroScene() {
  return <section id="top" className="flight-panel hero-scene" aria-labelledby="hero-title">
    <div className="hero-copy">
      <h1 id="hero-title">READY TO<br /><span>TAKE <em>OFF?</em></span></h1>
      <a className="primary-cta" href="#arrival">Encuentra tu vuelo <ArrowUpRight size={23} /></a>
    </div>
    <a className="scroll-cue" href="#explore" aria-label="Desplázate para explorar"><ArrowDown size={25} /></a>
  </section>
}

function ExploreScene() {
  return <section id="explore" className="flight-panel explore-scene" aria-labelledby="explore-title">
    <h2 id="explore-title">Europa está<br /><span>más cerca.</span></h2>
  </section>
}

function DestinationScenes() {
  return destinations.map((city, index) => <section
    id={index === 0 ? "destinations" : city.slug}
    key={city.slug}
    className={`flight-panel destination-panel ${index % 2 ? "destination-yellow" : ""}`}
    aria-labelledby={`city-${city.slug}`}
    style={{ "--city-size": city.name.length > 8 ? "17vw" : city.name.length > 6 ? "20vw" : "25vw" } as CSSProperties}
  >
    <div className="destination-copy">
      <h2 id={`city-${city.slug}`} className="destination-title">{city.name}</h2>
      <div className="destination-action"><p className="destination-fare">Desde <strong>{city.fare}<span>€*</span></strong></p><a className="destination-cta" href="#arrival">Volar a {city.name} <ArrowUpRight size={26} /></a></div>
    </div>
  </section>)
}

function FlightSearch() {
  return <section id="flight-search" className="booking-content" aria-labelledby="booking-title">
    <h2 id="booking-title">De imaginarlo<br /><span>a reservarlo.</span></h2>
    <div className="flight-search" aria-label="Vista previa visual del buscador de vuelos">
      <div className="search-field"><span><MapPin size={16} /> Origen</span><strong>Palma de Mallorca</strong></div>
      <div className="search-field"><span><MapPin size={16} /> Destino</span><strong>Roma</strong></div>
      <div className="search-field"><span><CalendarDays size={16} /> Fechas</span><strong>Elige tus fechas</strong></div>
      <div className="search-field"><span><Users size={16} /> Pasajeros</span><strong>1 adulto</strong></div>
    </div>
    <button className="primary-cta search-submit" type="button" aria-disabled="true" aria-describedby="booking-demo-note">Buscar vuelos <ArrowUpRight size={25} /></button>
    <p id="booking-demo-note" className="sr-only">Vista previa de diseño. Sin reservas reales. Precios ilustrativos.</p>
  </section>
}

function ArrivalScene() {
  return <section id="arrival" className="arrival-scene" aria-labelledby="booking-title">
    <FlightSearch />
    <a href="#top" className="back-top" aria-label="Volver al inicio"><ArrowUpRight size={22} /></a>
    <p className="sr-only">Independent redesign concept — SC WebStudio. Not affiliated with or endorsed by Ryanair.</p>
  </section>
}

export default function ScrollToFly() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const sceneRoot = root.current
    if (!sceneRoot) return
    gsap.registerPlugin(ScrollTrigger)
    const motion = gsap.matchMedia()
    motion.add("(prefers-reduced-motion: no-preference) and (min-height: 500px)", () => {
      const stage = sceneRoot.querySelector<HTMLElement>(".flight-stage")
      const track = sceneRoot.querySelector<HTMLElement>(".flight-track")
      const panels = Array.from(sceneRoot.querySelectorAll<HTMLElement>(".flight-panel"))
      if (!stage || !track || !panels.length) return
      sceneRoot.dataset.cinematic = "true"

      let contextCleanup: (() => void) | undefined
      const context = gsap.context(() => {
        // Every chapter shares one horizontal timeline. Holding between
        // transitions gives headlines and the final booking view time to land.
        const journey = gsap.timeline({ scrollTrigger: {
          trigger: stage, start: "top top",
          end: () => `+=${window.innerHeight * panels.length * 1.1}`,
          pin: true, scrub: true, invalidateOnRefresh: true,
          onUpdate: (self) => sceneRoot.style.setProperty("--journey-progress", String(self.progress)),
        } })
        panels.forEach((panel, index) => {
          if (index > 0) {
            journey.to(track, { x: () => -index * stage.clientWidth, duration: 1, ease: "power2.inOut" })
          }
          journey.addLabel(panel.id)
          journey.to({}, { duration: index === panels.length - 1 ? 1.4 : 0.85 })
        })

        // Cinematic chapters navigate along the timeline; the booking close
        // is a real section after the pin and uses its document position.
        const targetScroll = (hash: string) => {
          const target = document.getElementById(hash.slice(1))
          const trigger = journey.scrollTrigger
          if (!target || !sceneRoot.contains(target) || !trigger) return null
          const panel = target.closest<HTMLElement>(".flight-panel")
          if (panel && journey.labels[panel.id] !== undefined) {
            const progress = panel.id === "top" ? 0 : journey.labels[panel.id] / journey.duration()
            return trigger.start + progress * (trigger.end - trigger.start)
          }
          return window.scrollY + target.getBoundingClientRect().top
        }
        const navigate = (event: MouseEvent) => {
          const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null
          if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
          const top = targetScroll(link.hash)
          if (top === null) return
          event.preventDefault()
          history.replaceState(null, "", link.hash)
          window.scrollTo({ top, behavior: "smooth" })
        }
        sceneRoot.addEventListener("click", navigate)
        // Restore both cinematic chapters and the independent booking close.
        const restoreHash = () => {
          if (!window.location.hash) return
          const top = targetScroll(window.location.hash)
          if (top !== null) window.scrollTo({ top, behavior: "instant" })
        }
        gsap.fromTo(".booking-content", { y: 40, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, ease: "power2.out",
          scrollTrigger: { trigger: ".arrival-scene", start: "top 85%", end: "top 30%", scrub: true },
        })
        const restoreFrame = requestAnimationFrame(restoreHash)
        // Register cleanup with the context so Strict Mode cannot duplicate handlers.
        contextCleanup = () => {
          cancelAnimationFrame(restoreFrame)
          sceneRoot.removeEventListener("click", navigate)
        }
      }, sceneRoot)
      ScrollTrigger.refresh()
      return () => {
        contextCleanup?.()
        context.revert()
        delete sceneRoot.dataset.cinematic
        sceneRoot.style.removeProperty("--journey-progress")
      }
    })
    return () => motion.revert()
  }, [])

  return <main ref={root} className="ryanair-concept">
    <FlightBackground />
    <Navigation />
    <div className="flight-stage"><div className="flight-track"><HeroScene /><ExploreScene /><DestinationScenes /></div></div>
    <ArrivalScene />
    <div className="journey-line" aria-hidden="true"><span /></div>
  </main>
}
