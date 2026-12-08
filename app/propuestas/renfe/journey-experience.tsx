'use client'

import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, ArrowRight, ArrowUp, Menu } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const places = [
  { name: 'Madrid', image: '/propuestas/renfe/madrid.jpg', note: 'La ciudad que nunca se queda quieta.' },
  { name: 'Sevilla', image: '/propuestas/renfe/sevilla.jpg', note: 'Donde cada calle cuenta una historia.' },
  { name: 'Barcelona', image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=2200&q=88', note: 'Una ciudad que mira hacia el mar.' },
  { name: 'Málaga', image: '/propuestas/renfe/malaga.jpg', note: 'El tiempo se mide de otra manera.' },
]

const titleRevealStart = 6.1
const titleRevealEnd = 7.65

function LocalImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <img className={className} src={src} alt={alt} />
}

function RenfeMark({ light = false }: { light?: boolean }) {
  return <a href="#inicio" className={`brand ${light ? 'brand-light' : ''}`} aria-label="Renfe — volver al inicio">
    <span className="brand-symbol" aria-hidden="true">r</span><span className="brand-name">renfe</span>
  </a>
}

function Navigation() {
  return <header className="site-nav">
    <RenfeMark light />
    <nav className="nav-links" aria-label="Navegación principal">
      <a href="#destinos">Destinos</a><a href="#experiencia">Experiencias</a><a href="#el-viaje">El viaje</a>
    </nav>
    <a className="nav-cta" href="#final">Encuentra tu destino <ArrowUpRight size={14} /></a>
    <span className="concept-tag">CONCEPTO NO OFICIAL</span>
    <a className="menu-button" href="#destinos" aria-label="Ver destinos"><Menu size={20} /></a>
  </header>
}

function CinematicHero() {
  const heroRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    const sticky = stickyRef.current
    const video = videoRef.current
    if (!hero || !sticky || !video) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame: number | null = null

    const syncVideo = () => {
      frame = null
      if (video.seeking || !Number.isFinite(video.duration)) return

      const reveal = Math.min(1, Math.max(0,
        (video.currentTime - titleRevealStart) / (titleRevealEnd - titleRevealStart),
      ))
      hero.style.setProperty('--title-reveal', String(reveal))

      const { top, height } = hero.getBoundingClientRect()
      const distance = Math.max(1, height - sticky.offsetHeight)
      const progress = reducedMotion.matches ? 0 : Math.min(1, Math.max(0, -top / distance))
      const lastFrame = Math.max(0, video.duration - 1 / 24)
      const target = progress * lastFrame
      if (Math.abs(video.currentTime - target) >= 1 / 48) video.currentTime = target
    }

    const schedule = () => {
      if (frame === null) frame = requestAnimationFrame(syncVideo)
    }

    video.addEventListener('loadedmetadata', schedule)
    video.addEventListener('seeked', schedule)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reducedMotion.addEventListener('change', schedule)
    schedule()

    return () => {
      if (frame !== null) cancelAnimationFrame(frame)
      video.removeEventListener('loadedmetadata', schedule)
      video.removeEventListener('seeked', schedule)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reducedMotion.removeEventListener('change', schedule)
    }
  }, [])

  return <section ref={heroRef} className="renfe-hero-scroll" id="inicio" aria-label="El viaje empieza aquí">
    <div ref={stickyRef} className="hero-sticky">
      <div className="hero-image" aria-hidden="true">
        <video ref={videoRef} src="/propuestas/renfe/tren-animacion.mp4"
          poster="/propuestas/renfe/tren-portada.jpg" muted playsInline preload="auto" disablePictureInPicture />
      </div>
      <div className="hero-shade" />
      <div className="hero-grain" />
      <Navigation />
      <div className="hero-copy">
        <span className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> ESPAÑA EN MOVIMIENTO.</span>
        <h1><span>EL VIAJE</span><span className="title-line-two">EMPIEZA <i>AQUÍ.</i></span></h1>
        <div className="hero-bottom"><span className="hero-caption">01 — THE JOURNEY</span><a className="scroll-cue" href="#bienvenida">DESLIZA PARA SUBIR A BORDO <ArrowDown size={14} /></a></div>
      </div>
      <span className="hero-side-note">36° 43′ 12″ N&nbsp;&nbsp; / &nbsp;&nbsp;04° 25′ 21″ W</span>
      <span className="hero-counter">01 <span>/</span> 06</span>
      <div className="hero-transition" />
    </div>
  </section>
}

function TrainWindow() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true },
      })

      gsap.to('.window-reflection', {
        xPercent: 240,
        opacity: .9,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'bottom bottom', end: 'bottom center', scrub: true },
      })

      places.forEach((_, index) => {
        timeline.to(track, { xPercent: -100 * (index + 1), duration: .65, ease: 'power1.inOut' })
        timeline.to(track, { xPercent: -100 * (index + 1), duration: .35 })
      })
    })
    return () => media.revert()
  }, [])

  return <section ref={sectionRef} className="window-scene" id="bienvenida" aria-label="Destinos desde la ventana del tren">
    <span className="window-destinations-anchor" id="destinos" />
    <div className="window-sticky">
      <div className="window-frame">
        <div ref={trackRef} className="window-track">
          <div className="window-view window-welcome">
            <LocalImage src="/propuestas/renfe/spanish-landscape.png" alt="" className="window-photo" />
            <div className="window-copy">
              <span className="eyebrow"><span className="eyebrow-line" /> BIENVENIDO A BORDO</span>
              <h2>Hay mucho<br /><em>por descubrir.</em></h2>
              <p>El paisaje cambia. La sensación, también.</p>
            </div>
          </div>
          {places.map((place) => (
            <article key={place.name} className="window-view">
              <LocalImage src={place.image} alt="" className="window-photo" />
              <div className="window-copy">
                <h3>{place.name}</h3>
                <p>{place.note}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="window-glass" aria-hidden="true" />
        <div className="window-reflection" aria-hidden="true" />
      </div>
    </div>
  </section>
}

const stations = [
  { x: 300, y: 272, route: 'M254 275 Q278 262 300 272' },
  { x: 236, y: 389, route: 'M300 272 Q285 334 236 389' },
  { x: 472, y: 210, route: 'M236 389 Q329 365 472 210' },
  { x: 303, y: 421, route: 'M472 210 Q424 335 303 421' },
]

const campaignWords = ['Viaja.', 'Descubre.', 'Vuelve.']

function JourneyMontage() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: ({ progress }) => section.toggleAttribute('data-ending', progress >= 7.02 / 8.5),
        },
      })

      timeline
        .set('.montage-final', { autoAlpha: 0, clipPath: 'inset(0% 100% 0% 0%)' }, 0)
        .fromTo('.montage-glow', { autoAlpha: 1 }, { autoAlpha: 0, duration: .48 }, 0)
        .from('.campaign-ticket', { rotateY: -82, rotateX: 24, scale: .54, yPercent: 24, duration: .95, ease: 'power3.out' }, 0)
        .to('.ticket-connection', { scaleX: 1, duration: .32 }, 1.25)
        .to('.montage-rail', { autoAlpha: 1, scaleX: 1, duration: .45, ease: 'power2.inOut' }, 1.55)
        .fromTo('.montage-map', { autoAlpha: 0, clipPath: 'inset(50% 0 50%)' },
          { autoAlpha: 1, clipPath: 'inset(0% 0 0%)', duration: .53, ease: 'power2.inOut' }, 1.8)
        .to('.montage-rail', { autoAlpha: 0, duration: .24 }, 2.14)

      stations.forEach((_, index) => {
        const start = 2.33 + index * .71
        const photo = `.montage-stop:nth-of-type(${index + 1})`
        timeline
          .from(`.route-segment:nth-child(${index + 1})`, { strokeDashoffset: 1, duration: .26, ease: 'none' }, start)
          .from(`.route-station:nth-of-type(${index + 1})`, { opacity: .22, duration: .12 }, start + .16)
          .fromTo(photo, { autoAlpha: 0, clipPath: 'inset(0% 0% 0% 100%)' },
            { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: .17 }, start + .24)
          .to(photo, { autoAlpha: 0, duration: .14 }, start + .54)
      })

      timeline
        .fromTo('.montage-rail', { autoAlpha: 1, scaleX: 1, xPercent: -100 },
          { xPercent: 100, duration: .48, ease: 'power2.inOut', immediateRender: false }, 5.02)
        .set('.montage-rail', { autoAlpha: 0 }, 5.5)
        .fromTo('.montage-type', { autoAlpha: 0 }, { autoAlpha: 1, duration: .2 }, 5.18)

      campaignWords.forEach((_, index) => {
        const start = 5.2 + index * .63
        const word = `.montage-word:nth-child(${index + 1})`
        timeline.fromTo(word, {
          autoAlpha: 0,
          xPercent: [30, 0, -25][index],
          yPercent: [0, 60, 0][index],
          clipPath: ['inset(0% 100% 0% 0%)', 'inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 100%)'][index],
        }, {
          autoAlpha: 1, xPercent: 0, yPercent: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: .22, ease: 'power3.out',
        }, start)
        if (index < campaignWords.length - 1) timeline.set(word, { autoAlpha: 0 }, start + .63)
      })

      timeline
        .to('.montage-final', { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: .52, ease: 'power2.inOut' }, 7.02)
        .from('.final-heading', { opacity: 0, xPercent: -12, duration: .45, ease: 'power2.out' }, 7.38)
        .to('.final-image', { scale: 1.07, duration: .98, ease: 'none' }, 7.52)

      return () => section.removeAttribute('data-ending')
    }, section)
    return () => media.revert()
  }, [])

  return <section ref={sectionRef} className="journey-montage" id="experiencia" aria-label="El viaje">
    <span className="montage-map-anchor" id="el-viaje" />
    <span className="montage-final-anchor" id="final" />
    <div className="montage-sticky">
      <section className="montage-panel montage-ticket" aria-label="Billete Madrid a Sevilla">
        <div className="campaign-ticket">
          <div className="campaign-ticket-top"><strong>renfe <small>AVE</small></strong><span>ESPAÑA EN MOVIMIENTO</span></div>
          <div className="campaign-ticket-route">
            <div><small>ORIGEN</small><h2>Madrid</h2><span>Puerta de Atocha</span></div>
            <span className="ticket-connection" aria-hidden="true"><ArrowRight /></span>
            <div><small>DESTINO</small><h2>Sevilla</h2><span>Santa Justa</span></div>
          </div>
          <div className="campaign-ticket-bottom"><span>01 · MAD / SEV</span><span className="campaign-barcode" aria-hidden="true" /></div>
        </div>
      </section>
      <section className="montage-panel montage-map" aria-label="Mapa de destinos">
        <svg className="montage-map-image" viewBox="90 70 450 435" role="img" aria-label="Ruta ilustrada por Madrid, Sevilla, Barcelona y Málaga">
          <path className="montage-map-shape" d="M110 183 154 142 203 128 243 100 294 115 331 88 383 108 417 96 443 125 487 137 502 176 536 198 516 231 529 261 499 286 490 324 459 343 448 381 416 402 404 439 368 447 341 476 302 467 267 489 232 467 202 472 176 438 140 425 135 392 104 367 119 333 94 305 108 273 89 245 108 216Z" />
          <g>{stations.map(({ route }) => <path key={route} className="route-segment" d={route} pathLength="1" />)}</g>
          <g>{stations.map(({ x, y }, index) => (
            <g key={places[index].name} className="route-station">
              <circle cx={x} cy={y} r="5" />
              <text x={x + 10} y={y - 10} textAnchor={index === 2 ? 'end' : 'start'}>{places[index].name}</text>
            </g>
          ))}</g>
        </svg>
      </section>
      <div className="montage-stops">
        {places.map((place) => (
          <section key={place.name} className="montage-panel montage-stop">
            <LocalImage src={place.image} alt="" className="montage-photo" />
            <h2>{place.name}</h2>
          </section>
        ))}
      </div>
      <section className="montage-panel montage-type" aria-label="Viaja. Descubre. Vuelve.">
        {campaignWords.map((word) => <p key={word} className="montage-word">{word}</p>)}
      </section>
      <section className="montage-panel montage-final">
        <div className="final-image"><LocalImage src="/propuestas/renfe/ave-cinematic.png" alt="Tren AVE en movimiento" /></div>
        <div className="final-heading"><h2>¿Dónde<br /><em>nos vamos?</em></h2></div>
        <footer className="final-footer">
          <span>Concepto de rediseño independiente y no oficial · SC WebStudio</span>
          <a href="https://commons.wikimedia.org/wiki/File:Vista_gibralfaro_malaga.jpg">Foto de Málaga · NACLE, CC BY-SA 4.0</a>
          <a href="#inicio">Volver al inicio <ArrowUp size={14} /></a>
        </footer>
      </section>
      <div className="montage-rail" aria-hidden="true" />
      <div className="montage-glow" aria-hidden="true" />
    </div>
  </section>
}

function JourneyProgress() {
  return <aside className="journey-progress" aria-label="Progreso del viaje"><span className="progress-start">01</span><div className="progress-track"><div className="progress-fill" /><span className="progress-train"><ArrowRight size={11} /></span></div><span className="progress-end">06</span></aside>
}

export function JourneyExperience() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('.hero-eyebrow', { y: 18, opacity: 0, duration: 1, delay: .2, ease: 'power3.out' })
      gsap.from('.hero-bottom, .hero-side-note, .hero-counter', { opacity: 0, y: 16, duration: .8, delay: .8, stagger: .08, ease: 'power2.out' })
      gsap.to('.hero-image', { scale: 1.04, ease: 'none', scrollTrigger: { trigger: '.renfe-hero-scroll', start: 'top top', end: 'bottom bottom', scrub: true } })
      gsap.to('.progress-fill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true } })
      gsap.to('.progress-train', { top: '100%', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  return <main ref={root} className="journey-page">
    <JourneyProgress />
    <CinematicHero />
    <TrainWindow />
    <JourneyMontage />
  </main>
}
