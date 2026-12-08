'use client'

import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, ArrowRight, ArrowUp, Menu } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const places = [
  { name: 'MADRID', tag: 'CAPITAL EN MOVIMIENTO', number: '01', coordinates: '40° 25′ N  ·  3° 42′ W', image: 'photo-1543783207-ec64e4d95325', className: 'destination-madrid', note: 'La ciudad que nunca se queda quieta.' },
  { name: 'SEVILLA', tag: 'LUZ QUE PERMANECE', number: '02', coordinates: '37° 23′ N  ·  5° 59′ W', image: 'photo-1559386484-97dfc0e15539', className: 'destination-sevilla', note: 'Donde cada calle cuenta una historia.' },
  { name: 'BARCELONA', tag: 'FORMAS QUE INSPIRAN', number: '03', coordinates: '41° 23′ N  ·  2° 10′ E', image: 'photo-1583422409516-2895a77efded', className: 'destination-barcelona', note: 'Una ciudad que mira hacia el mar.' },
  { name: 'MÁLAGA', tag: 'EL MEDITERRÁNEO TE ESPERA', number: '04', coordinates: '36° 43′ N  ·  4° 25′ W', image: 'photo-1500375592092-40eb2168fd21', className: 'destination-malaga', note: 'El tiempo se mide de otra manera.' },
]

function Image({ id, alt, className = '' }: { id: string; alt: string; className?: string }) {
  return <img className={className} src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=2200&q=88`} alt={alt} />
}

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
  return <section ref={heroRef} className="hero-scroll" id="inicio" aria-label="El viaje empieza aquí">
    <div className="hero-sticky">
      <div className="hero-image" aria-hidden="true"><LocalImage src="/ave-cinematic.png" alt="" /></div>
      <div className="hero-shade" />
      <div className="hero-grain" />
      <Navigation />
      <div className="hero-copy">
        <span className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> ESPAÑA EN MOVIMIENTO.</span>
        <h1><span className="title-mask"><span>EL VIAJE</span></span><span className="title-mask title-line-two"><span>EMPIEZA <i>AQUÍ.</i></span></span></h1>
        <div className="hero-bottom"><span className="hero-caption">01 — THE JOURNEY</span><a className="scroll-cue" href="#bienvenida">DESLIZA PARA SUBIR A BORDO <ArrowDown size={14} /></a></div>
      </div>
      <span className="hero-side-note">36° 43′ 12″ N&nbsp;&nbsp; / &nbsp;&nbsp;04° 25′ 21″ W</span>
      <span className="hero-counter">01 <span>/</span> 07</span>
      <div className="hero-transition" />
    </div>
  </section>
}

function TrainWindow() {
  return <section className="window-scene" id="bienvenida">
    <div className="window-landscape" aria-hidden="true">
      <div className="landscape-layer landscape-far"><LocalImage src="/spanish-landscape.png" alt="" /></div>
      <div className="landscape-layer landscape-near"><Image id="photo-1501785888041-af3ef285b470" alt="" /></div>
      <div className="window-glass" />
    </div>
    <div className="window-frame" aria-hidden="true"><div className="frame-top" /><div className="frame-left" /><div className="frame-right" /><div className="frame-bottom" /><div className="frame-highlight" /></div>
    <div className="window-copy"><span className="eyebrow"><span className="eyebrow-line" /> BIENVENIDO A BORDO</span><h2>Hay mucho<br /><em>por descubrir.</em></h2><p>El paisaje cambia. La sensación, también.</p></div>
    <div className="window-data"><span>AVE · 03162</span><span>VELOCIDAD DE CRUCERO</span><strong>300 <small>km/h</small></strong></div>
    <div className="window-caption">UNA VENTANA. MIL HORIZONTES.</div>
  </section>
}

function DestinationScene({ place }: { place: typeof places[number] }) {
  return <article className={`destination-scene ${place.className}`}>
    <Image id={place.image} alt={`Paisaje y arquitectura de ${place.name}`} className="destination-photo" />
    <div className="destination-overlay" />
    <div className="destination-top"><span>{place.number} / 04</span><span>{place.tag}</span></div>
    <span className="destination-coordinates">{place.coordinates}</span>
    <h3>{place.name}</h3>
    <div className="destination-bottom"><p>{place.note}</p><span>DESCUBRIR <ArrowUpRight size={16} /></span></div>
    <div className="rail-graphic" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
  </article>
}

function Destinations() {
  return <section className="destinations-section" id="destinos">
    <div className="destinations-intro"><span className="eyebrow"><span className="eyebrow-line" /> ESPAÑA EN MOVIMIENTO</span><h2>Un país.<br /><em>Mil maneras</em> de sentir.</h2><p>Hay destinos que se visitan.<br />Y otros que se quedan contigo.</p><span className="intro-index">DESLIZA PARA EXPLORAR <ArrowDownRight size={16} /></span></div>
    <div className="destination-list">{places.map((place) => <DestinationScene key={place.name} place={place} />)}</div>
    <div className="destinations-outro"><span>EL VIAJE ES TUYO</span><span>04 DESTINOS · INFINITAS HISTORIAS</span></div>
  </section>
}

function TicketExperience() {
  return <section className="ticket-section" id="experiencia">
    <div className="ticket-heading"><span className="eyebrow"><span className="eyebrow-line" /> EL BILLETE COMO OBJETO</span><h2>Un billete.<br /><em>Infinitas historias.</em></h2></div>
    <div className="ticket-stage">
      <div className="ticket ticket-back ticket-back-two"><span className="ticket-brand">renfe<span> · AVE</span></span><span className="ticket-ghost">ESPAÑA<br />EN MOVIMIENTO</span></div>
      <div className="ticket ticket-back ticket-back-one"><span className="ticket-brand">renfe<span> · AVE</span></span><span className="ticket-route-small">SEVILLA <ArrowRight size={14} /> MÁLAGA</span><span className="ticket-ghost">EL VIAJE<br />EMPIEZA AQUÍ</span></div>
      <div className="ticket ticket-front"><div className="ticket-top"><span className="ticket-brand">renfe<span> · AVE</span></span><span className="ticket-label">UN BILLETE PARA IMAGINAR</span></div><div className="ticket-route"><div><span>ORIGEN</span><strong>MADRID</strong><small>Puerta de Atocha</small></div><span className="route-arrow"><ArrowRight size={25} /></span><div><span>DESTINO</span><strong>SEVILLA</strong><small>Santa Justa</small></div></div><div className="ticket-footer"><span>ESPAÑA EN MOVIMIENTO · 001</span><div className="barcode" aria-hidden="true" /><span>EL VIAJE ES TUYO</span></div><div className="ticket-stub">R<br />E<br />N<br />F<br />E</div></div>
      <span className="ticket-orbit orbit-one" /><span className="ticket-orbit orbit-two" />
    </div>
    <div className="ticket-footnote"><span>UN PEQUEÑO COMIENZO.</span><span>LO QUE VIENE DESPUÉS, LO DECIDES TÚ.</span></div>
  </section>
}

function RailwayMap() {
  return <section className="map-section" id="el-viaje">
    <div className="map-copy"><span className="eyebrow"><span className="eyebrow-line" /> CONECTANDO ESPAÑA</span><h2>MÁS CERCA<br /><em>DE TODO.</em></h2><p>Un horizonte nuevo<br />a la vuelta de cada estación.</p><span className="map-coordinates">40° 25′ 01.2″ N<br />03° 42′ 11.8″ W</span></div>
    <div className="map-visual" aria-label="Ilustración decorativa de rutas ferroviarias por España">
      <div className="map-photo map-photo-one"><Image id="photo-1539037116277-4db20889f2d4" alt="Arquitectura de una ciudad española" /></div><div className="map-photo map-photo-two"><Image id="photo-1518509562904-e7ef99cdcc86" alt="Paisaje mediterráneo español" /></div>
      <svg className="spain-map" viewBox="0 0 620 590" role="img" aria-label="Mapa estilizado con conexiones entre destinos">
        <path className="map-shape" d="M110 183 154 142 203 128 243 100 294 115 331 88 383 108 417 96 443 125 487 137 502 176 536 198 516 231 529 261 499 286 490 324 459 343 448 381 416 402 404 439 368 447 341 476 302 467 267 489 232 467 202 472 176 438 140 425 135 392 104 367 119 333 94 305 108 273 89 245 108 216Z" />
        <path className="route route-main" d="M302 284 C276 235 249 219 213 205 S152 231 136 285 S185 339 231 324 S326 295 378 342 S444 329 466 274 M302 284 C346 220 393 193 466 274 M302 284 C315 354 321 397 367 437" />
        <path className="route route-secondary" d="M213 205 C240 270 229 296 231 324 M378 342 C390 293 405 248 466 274 M136 285 C165 322 193 334 231 324" />
        {[[302,284,'MADRID'],[213,205,'BARCELONA'],[136,285,'SEVILLA'],[378,342,'VALENCIA'],[367,437,'MÁLAGA'],[466,274,'ZARAGOZA'],[231,324,'CÓRDOBA']].map(([x,y,name]) => <g className="map-station" key={name as string}><circle cx={x as number} cy={y as number} r="4" /><circle className="station-pulse" cx={x as number} cy={y as number} r="9" /><text x={(x as number)+10} y={(y as number)-10}>{name}</text></g>)}
        <circle className="route-train" r="5"><animateMotion dur="12s" repeatCount="indefinite" path="M302 284 C276 235 249 219 213 205 S152 231 136 285 S185 339 231 324 S326 295 378 342 S444 329 466 274" /></circle>
      </svg>
      <span className="map-legend"><i /> ALTA VELOCIDAD · CONEXIONES QUE ACERCAN</span>
    </div>
    <div className="map-bottom"><span>42° N — 36° N</span><span>EL PAÍS, A TU ALCANCE</span></div>
  </section>
}

function TypographyExperience() {
  return <section className="type-section" aria-label="Viaja. Descubre. Siente. Vuelve.">
    <div className="type-track"><span className="type-kicker">NO ES SOLO LLEGAR.</span><span className="type-word type-word-one">VIAJA.</span><span className="type-word type-word-two">DESCUBRE.</span><span className="type-word type-word-three">SIENTE.</span><span className="type-word type-word-four">VUELVE.</span><span className="type-foot">ESPAÑA EN MOVIMIENTO · RENFE</span></div>
    <div className="type-photo type-photo-a"><Image id="photo-1470770841072-f978cf4d019e" alt="Montañas bajo la luz dorada del atardecer" /></div><div className="type-photo type-photo-b"><Image id="photo-1516483638261-f4dbaf036963" alt="Pueblo mediterráneo bañado de sol" /></div>
    <div className="type-rail-lines" aria-hidden="true"><i /><i /><i /></div>
  </section>
}

function FinalScene() {
  return <section className="final-scene" id="final">
    <div className="final-image"><Image id="photo-1474487548417-781cb71495f3" alt="Tren atravesando un paisaje montañoso al atardecer" /></div><div className="final-image-shade" />
    <div className="final-heading"><span className="eyebrow"><span className="eyebrow-line" /> EL PRÓXIMO CAPÍTULO ES TUYO</span><h2>¿DÓNDE<br /><em>NOS VAMOS?</em></h2></div>
    <div className="visual-search" aria-label="Buscador de billetes conceptual, no funcional"><div><span>ORIGEN</span><strong>Madrid</strong></div><ArrowRight size={17} /><div><span>DESTINO</span><strong>Elige tu destino</strong></div><div><span>FECHA</span><strong>— / — / —</strong></div><div><span>VIAJEROS</span><strong>01</strong></div><a href="#inicio" aria-label="Empezar el viaje">EMPIEZA TU VIAJE <ArrowUpRight size={16} /></a></div>
    <div className="final-footer"><span>Concepto de rediseño independiente y no oficial — SC WebStudio.</span><span>ESPAÑA EN MOVIMIENTO. <ArrowUp size={13} /></span></div>
  </section>
}

function JourneyProgress() {
  return <aside className="journey-progress" aria-label="Progreso del viaje"><span className="progress-start">01</span><div className="progress-track"><div className="progress-fill" /><span className="progress-train"><ArrowRight size={11} /></span></div><span className="progress-end">07</span></aside>
}

export function JourneyExperience() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('.hero-eyebrow', { y: 18, opacity: 0, duration: 1, delay: .2, ease: 'power3.out' })
      gsap.from('.title-mask > span', { yPercent: 115, duration: 1.25, stagger: .13, delay: .25, ease: 'power4.out' })
      gsap.from('.hero-bottom, .hero-side-note, .hero-counter', { opacity: 0, y: 16, duration: .8, delay: .8, stagger: .08, ease: 'power2.out' })
      gsap.to('.hero-copy, .hero-side-note, .hero-counter', { opacity: 0, y: -50, ease: 'none', scrollTrigger: { trigger: '.hero-scroll', start: 'top top', end: 'bottom bottom', scrub: true } })
      gsap.to('.hero-image', { scale: 1.04, ease: 'none', scrollTrigger: { trigger: '.hero-scroll', start: 'top top', end: 'bottom bottom', scrub: true } })
      gsap.from('.window-copy > *', { y: 45, opacity: 0, stagger: .13, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.window-scene', start: 'top 68%' } })
      gsap.to('.landscape-far', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.window-scene', start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.to('.landscape-near', { xPercent: 12, ease: 'none', scrollTrigger: { trigger: '.window-scene', start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from('.destination-scene', { clipPath: 'inset(12% 14% 12% 14% round 2px)', opacity: .55, stagger: .2, duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: '.destination-list', start: 'top 75%' } })
      gsap.utils.toArray<HTMLElement>('.destination-scene h3').forEach((heading) => gsap.fromTo(heading, { xPercent: -8 }, { xPercent: 3, ease: 'none', scrollTrigger: { trigger: heading.closest('.destination-scene'), start: 'top bottom', end: 'bottom top', scrub: true } }))
      gsap.from('.ticket-front', { y: 160, rotateX: 28, rotateZ: -8, opacity: 0, duration: 1.3, ease: 'power3.out', scrollTrigger: { trigger: '.ticket-section', start: 'top 60%' } })
      gsap.to('.ticket-back-one', { x: 70, y: -34, rotateZ: 8, ease: 'none', scrollTrigger: { trigger: '.ticket-section', start: 'top center', end: 'bottom center', scrub: true } })
      gsap.to('.ticket-back-two', { x: -72, y: 22, rotateZ: -7, ease: 'none', scrollTrigger: { trigger: '.ticket-section', start: 'top center', end: 'bottom center', scrub: true } })
      gsap.from('.map-shape', { opacity: 0, scale: .9, transformOrigin: '50% 50%', duration: 1.1, scrollTrigger: { trigger: '.map-section', start: 'top 65%' } })
      gsap.from('.route', { strokeDashoffset: 900, duration: 2, stagger: .25, ease: 'power2.inOut', scrollTrigger: { trigger: '.map-visual', start: 'top 65%' } })
      gsap.from('.map-photo', { clipPath: 'inset(100% 0 0 0)', stagger: .2, duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: '.map-visual', start: 'top 70%' } })
      gsap.utils.toArray<HTMLElement>('.type-word').forEach((word, i) => gsap.fromTo(word, { xPercent: i % 2 ? 12 : -12, opacity: .2 }, { xPercent: i % 2 ? -6 : 6, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.type-section', start: 'top bottom', end: 'bottom top', scrub: true } }))
      gsap.from('.final-heading > *, .visual-search', { y: 42, opacity: 0, stagger: .14, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.final-scene', start: 'top 60%' } })
      gsap.to('.progress-fill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true } })
      gsap.to('.progress-train', { top: '100%', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  return <main ref={root} className="journey-page">
    <JourneyProgress />
    <CinematicHero />
    <TrainWindow />
    <Destinations />
    <TicketExperience />
    <RailwayMap />
    <TypographyExperience />
    <FinalScene />
  </main>
}
