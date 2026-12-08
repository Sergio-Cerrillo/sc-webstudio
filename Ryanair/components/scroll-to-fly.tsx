'use client'

import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, ArrowRight, Menu } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const destinations = [
  { name: 'Roma', country: 'ITALIA', code: 'FCO', coords: '41°54′ N  12°30′ E', fare: '€19.99*', image: 'photo-1552832230-c0197dd311b5', note: 'A city that never stops telling stories.' },
  { name: 'París', country: 'FRANCIA', code: 'CDG', coords: '48°51′ N  02°21′ E', fare: '€24.99*', image: 'photo-1502602898657-3e91760cbb34', note: 'Find your own kind of magic.' },
  { name: 'Londres', country: 'REINO UNIDO', code: 'STN', coords: '51°30′ N  00°07′ W', fare: '€21.99*', image: 'photo-1513635269975-59663e0ac1ad', note: 'A little more London in your life.' },
  { name: 'Lisboa', country: 'PORTUGAL', code: 'LIS', coords: '38°43′ N  09°08′ W', fare: '€18.99*', image: 'photo-1555881400-74d7acaacd8b', note: 'Take the long way to the ocean.' },
  { name: 'Barcelona', country: 'ESPAÑA', code: 'BCN', coords: '41°23′ N  02°10′ E', fare: '€22.99*', image: 'photo-1583422409516-2895a77efded', note: 'Make room for one more sunset.' },
  { name: 'Ámsterdam', country: 'PAÍSES BAJOS', code: 'AMS', coords: '52°22′ N  04°54′ E', fare: '€20.99*', image: 'photo-1512470876302-972faa2aa9a4', note: 'Get lost. Find something new.' },
]

const sceneNames = ['TAKE OFF', 'TAKE OFF', 'CRUISING', 'CRUISING', 'CRUISING', 'ARRIVAL']

function FlightBackground() {
  return <div className="flight-background" aria-hidden="true"><img src="/flight-sky.png" alt="" /></div>
}

function Navigation() {
  return <header className="site-nav">
    <a className="brand-mark" href="#top" aria-label="Ryanair concept home"><span className="brand-symbol">✦</span><span>Ryanair</span><sup>®</sup></a>
    <nav className="nav-links" aria-label="Main navigation"><a href="#destinations">Destinos</a><a href="#routes">Explora</a><a href="#arrival">Vuela</a></nav>
    <a className="nav-cta" href="#arrival">Reserva tu vuelo <ArrowUpRight size={16} /></a>
    <button className="mobile-menu" aria-label="Open navigation"><Menu size={22} /></button>
  </header>
}

function FlightProgress() {
  const progress = useRef<HTMLDivElement>(null)
  const marker = useRef<HTMLDivElement>(null)
  return <aside className="flight-progress" aria-label="Journey progress">
    <div className="progress-top"><span>JOURNEY</span><span className="progress-count" data-scene-count>01 <i>/</i> 06</span></div>
    <div className="progress-track"><div className="progress-fill" ref={progress} /><div className="progress-plane" ref={marker}>✦</div></div>
    <div className="progress-bottom"><span data-flight-state>TAKE OFF</span><span data-progress-percent>00%</span></div>
  </aside>
}

function HeroScene() {
  return <section id="top" className="scene hero-scene" data-scene="01">
    <div className="hero-topline reveal"><span>THE SKY IS NOT THE LIMIT</span><span>51°30′ N&nbsp; 00°07′ W</span></div>
    <div className="hero-copy">
      <div className="headline-mask"><h1 className="hero-line reveal">READY TO</h1></div>
      <div className="headline-mask hero-second"><h1 className="hero-line reveal"><span>TAKE</span> <em>OFF?</em></h1></div>
    </div>
    <div className="hero-aside reveal"><span className="aside-rule" /><p>YOUR NEXT<br />CHAPTER IS<br /><b>UP THERE.</b></p><span className="flight-number">FR&nbsp; 2025</span></div>
    <div className="hero-bottom reveal"><span className="small-coord">ALT&nbsp; 10,000 FT<br />HDG&nbsp; 090°</span><a className="scroll-cue" href="#takeoff"><span>SCROLL TO FLY</span><ArrowDown size={15} /></a><span className="departure-label">DEPARTURE&nbsp; —&nbsp; NOW</span></div>
    <div className="hero-crosshair" aria-hidden="true">+</div>
  </section>
}

function TakeoffScene() {
  return <section id="takeoff" className="scene takeoff-scene" data-scene="02">
    <div className="scene-kicker reveal"><span>02 — LIFT OFF</span><span>NO FIXED PLANS REQUIRED</span></div>
    <div className="takeoff-copy"><p className="eyebrow reveal">THE ONLY THING YOU NEED TO PACK</p><h2 className="reveal">Más kilómetros.<br /><span>Menos excusas.</span></h2></div>
    <div className="takeoff-orbit" aria-hidden="true"><span>FREEDOM, IN FLIGHT</span><span className="orbit-line" /><ArrowUpRight size={24} /></div>
    <div className="takeoff-footer reveal"><span>BOARDING CALL FOR EVERYWHERE</span><span>↑ &nbsp;CLIMB RATE&nbsp; +2,400 FT/MIN</span></div>
  </section>
}

function CruiseScene() {
  return <section className="scene cruise-scene" data-scene="03">
    <div className="scene-kicker reveal"><span>03 — CRUISING ALTITUDE</span><span>NO WINDOW SEAT REQUIRED</span></div>
    <div className="cruise-copy"><p className="eyebrow reveal">SOMEWHERE BETWEEN HERE &amp; THERE</p><h2><span className="word-mask"><b className="reveal">Europa está</b></span><span className="word-mask second-word"><b className="reveal">más cerca.</b></span></h2></div>
    <div className="instrument instrument-left reveal"><span>ALTITUDE</span><strong>35,000</strong><small>FEET ABOVE ORDINARY</small></div>
    <div className="instrument instrument-right reveal"><span>GROUND SPEED</span><strong>∞</strong><small>PLANS PER HOUR</small></div>
    <div className="cruise-center-mark" aria-hidden="true">✳</div>
    <div className="cruise-footer reveal"><span>LOOK OUT, NOT DOWN</span><span>FLIGHT PATH: OPEN</span></div>
  </section>
}

function DestinationsScene() {
  return <section id="destinations" className="destinations-scene" data-scene="04">
    <div className="destination-intro"><span className="eyebrow">04 — YOUR WORLD, WIDER</span><h2>One sky.<br /><i>Six ways out.</i></h2><span className="destination-hint">KEEP SCROLLING TO EXPLORE <ArrowRight size={14} /></span></div>
    <div className="destination-track">
      {destinations.map((city, index) => <article className={`destination-panel destination-${index + 1}`} key={city.name}>
        <div className="destination-photo" style={{ backgroundImage: `url(https://images.unsplash.com/${city.image}?auto=format&fit=crop&w=1500&q=85)` }} />
        <div className="photo-wash" />
        <div className="destination-index">EUROPE / 0{index + 1}</div>
        <div className="destination-heading"><span>{city.country}</span><h3>{city.name}</h3><p>{city.note}</p></div>
        <div className="destination-meta"><span>{city.coords}<br />ARRIVAL&nbsp; {city.code}</span><b>FROM <strong>{city.fare}</strong></b></div>
        <span className="destination-cross">✳</span>
      </article>)}
    </div>
  </section>
}

function RoutesScene() {
  return <section id="routes" className="scene routes-scene" data-scene="05">
    <div className="scene-kicker reveal"><span>05 — CONNECT THE DOTS</span><span>THE WORLD IS YOURS</span></div>
    <div className="routes-copy"><p className="eyebrow reveal">A LITTLE CLOSER TO EVERYWHERE</p><h2 className="reveal">El mundo está<br /><span>más cerca</span><br />de lo que crees.</h2></div>
    <div className="route-map" aria-hidden="true">
      <svg viewBox="0 0 700 500" fill="none">
        <path className="map-outline" d="M131 103l36-26 54 8 24-28 41 15 28-23 42 17 37-5 28 24 51 8 16 32 44 25-12 36 22 25-26 29-48 7-21 37-35 13-15 50-38 18-22-33-38 5-25-30-41 5-24-35-38 5-28-32-40 6-19-42-35-18 10-35-27-28 16-37-8-27 27-19z" />
        <path className="route-path route-a" d="M222 214 Q280 102 381 165 T520 222" /><path className="route-path route-b" d="M222 214 Q300 280 367 350 T455 310" /><path className="route-path route-c" d="M381 165 Q440 210 455 310" />
        <circle className="route-dot" cx="222" cy="214" r="7"/><circle className="route-dot" cx="381" cy="165" r="6"/><circle className="route-dot" cx="520" cy="222" r="6"/><circle className="route-dot" cx="455" cy="310" r="6"/><circle className="route-dot" cx="367" cy="350" r="5"/>
      </svg>
      <span className="map-city city-origin">YOU ARE HERE</span><span className="map-city city-paris">PARIS</span><span className="map-city city-rome">ROME</span><span className="map-city city-london">LONDON</span><span className="map-city city-lisbon">LISBON</span><span className="map-plane">✈</span>
    </div>
    <div className="routes-footer reveal"><span>NO STRAIGHT LINES REQUIRED</span><span>ROUTES SHOWN FOR THE JOY OF IT</span></div>
  </section>
}

function FlightSearch() {
  return <div className="flight-search reveal" aria-label="Decorative flight search">
    <div className="search-field"><span>FROM</span><strong>Somewhere</strong><small>ANY AIRPORT</small></div><span className="search-arrow">↗</span>
    <div className="search-field"><span>TO</span><strong>Anywhere</strong><small>EUROPE</small></div>
    <div className="search-field search-date"><span>WHEN</span><strong>Whenever</strong><small>YOUR CALL</small></div>
    <div className="search-field search-guests"><span>WHO</span><strong>All of us</strong><small>GOOD COMPANY</small></div>
    <a className="search-submit" href="#top">LET&apos;S FLY <ArrowUpRight size={18} /></a>
  </div>
}

function ArrivalScene() {
  return <section id="arrival" className="scene arrival-scene" data-scene="06">
    <div className="scene-kicker reveal"><span>06 — ARRIVAL</span><span>LAND SOMEWHERE NEW</span></div>
    <div className="arrival-copy"><p className="eyebrow reveal">THIS IS YOUR SIGN</p><h2 className="reveal">Tu próxima historia<br /><i>empieza aquí.</i></h2><p className="arrival-sub reveal">The best stories start with a departure.</p></div>
    <FlightSearch />
    <footer className="site-footer"><span className="disclaimer">Independent redesign concept — SC WebStudio<br />Not affiliated with or endorsed by Ryanair.</span><a href="#top" className="back-top">BACK TO TAKE OFF <ArrowUpRight size={15} /></a><span className="footer-mark">✦&nbsp; RYANAIR / CONCEPT</span></footer>
  </section>
}

export default function ScrollToFly() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!reducedMotion) {
        gsap.fromTo('.site-nav', { yPercent: -120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power4.out', delay: 0.2 })
        gsap.fromTo('.hero-line', { yPercent: 115, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.16, ease: 'power4.out', delay: 0.35 })
        gsap.fromTo('.hero-topline, .hero-aside, .hero-bottom', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.85 })

        gsap.utils.toArray<HTMLElement>('.scene:not(.hero-scene) .reveal, .cruise-copy .reveal').forEach((element) => {
          gsap.fromTo(element, { y: 46, opacity: 0, clipPath: 'inset(0 0 18% 0)' }, {
            y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: element.closest('.scene'), start: 'top 72%', end: 'top 20%', toggleActions: 'play reverse play reverse' },
          })
        })
        gsap.to('.hero-copy', { yPercent: -42, opacity: 0, scale: 0.92, ease: 'none', scrollTrigger: { trigger: '.hero-scene', start: 'top top', end: 'bottom top', scrub: true } })
        gsap.to('.hero-aside', { x: 90, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero-scene', start: 'top top', end: 'bottom top', scrub: true } })
        gsap.fromTo('.takeoff-copy h2', { x: -80, scale: 0.94 }, { x: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.takeoff-scene', start: 'top bottom', end: 'center center', scrub: true } })
        gsap.to('.takeoff-orbit', { x: 100, rotate: 8, ease: 'none', scrollTrigger: { trigger: '.takeoff-scene', start: 'top bottom', end: 'bottom top', scrub: true } })
        gsap.to('.cruise-center-mark', { rotate: 180, y: -48, ease: 'none', scrollTrigger: { trigger: '.cruise-scene', start: 'top bottom', end: 'bottom top', scrub: true } })
        gsap.to('.route-map', { y: -35, ease: 'none', scrollTrigger: { trigger: '.routes-scene', start: 'top bottom', end: 'bottom top', scrub: true } })
        gsap.to('.arrival-copy', { y: -24, ease: 'none', scrollTrigger: { trigger: '.arrival-scene', start: 'top bottom', end: 'bottom top', scrub: true } })

        const panels = gsap.utils.toArray<HTMLElement>('.destination-panel')
        const track = document.querySelector<HTMLElement>('.destination-track')
        if (track && panels.length) {
          const horizontalMotion = gsap.to(track, { x: () => -(track.scrollWidth - window.innerWidth), ease: 'none', scrollTrigger: { trigger: '.destinations-scene', start: 'top top', end: () => `+=${track.scrollWidth - window.innerWidth}`, pin: true, scrub: 1, invalidateOnRefresh: true } })
          panels.forEach((panel) => {
            gsap.fromTo(panel.querySelector('.destination-photo'), { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: panel, containerAnimation: horizontalMotion, start: 'left right', end: 'right left', scrub: true } })
          })
        }
      }

      const allScenes = gsap.utils.toArray<HTMLElement>('[data-scene]')
      allScenes.forEach((scene, index) => ScrollTrigger.create({
        trigger: scene, start: 'top center', end: 'bottom center',
        onEnter: () => updateJourney(index), onEnterBack: () => updateJourney(index),
      }))
      ScrollTrigger.create({ trigger: document.body, start: 'top top', end: 'bottom bottom', onUpdate: (self) => {
        const percent = Math.round(self.progress * 100)
        const fill = document.querySelector<HTMLElement>('.progress-fill')
        const marker = document.querySelector<HTMLElement>('.progress-plane')
        const value = document.querySelector<HTMLElement>('[data-progress-percent]')
        if (fill) fill.style.height = `${percent}%`
        if (marker) marker.style.top = `${percent}%`
        if (value) value.textContent = `${String(percent).padStart(2, '0')}%`
      } })
      function updateJourney(index: number) {
        const count = document.querySelector<HTMLElement>('[data-scene-count]')
        const state = document.querySelector<HTMLElement>('[data-flight-state]')
        if (count) count.innerHTML = `${String(index + 1).padStart(2, '0')} <i>/</i> 06`
        if (state) state.textContent = sceneNames[index] ?? 'CRUISING'
      }
    }, root)
    return () => context.revert()
  }, [])

  return <main ref={root} className="experience-shell">
    <FlightBackground />
    <Navigation />
    <FlightProgress />
    <div className="flight-content"><HeroScene /><TakeoffScene /><CruiseScene /><DestinationsScene /><RoutesScene /><ArrivalScene /></div>
    <div className="edge-label" aria-hidden="true">SCROLL TO FLY &nbsp;·&nbsp; RYR / 01</div>
  </main>
}
