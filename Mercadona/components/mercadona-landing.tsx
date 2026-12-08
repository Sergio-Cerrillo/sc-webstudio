'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ArrowDown, ArrowRight, ArrowUpRight, Menu } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

const freshStories = [
  { name: 'Fresas', note: 'Dulces días,\nrecién recogidos.', tone: 'berry', image: '/produce-hero.png', crop: 'strawberry' },
  { name: 'Aguacates', note: 'En su punto.\nComo te gustan.', tone: 'leaf', image: '/produce-hero.png', crop: 'avocado' },
  { name: 'Naranjas', note: 'Un poco de sol\nen cada gajo.', tone: 'citrus', image: '/produce-hero.png', crop: 'orange' },
  { name: 'Tomates', note: 'Sabor de verdad,\ntodos los días.', tone: 'tomato', image: '/produce-hero.png', crop: 'tomato' },
]

const categories = [
  { title: 'Frutas y\nverduras', sub: 'Frescura que se nota', tone: 'cat-green', size: 'wide', icon: '01' },
  { title: 'Panadería', sub: 'Recién hecho, cada día', tone: 'cat-bread', size: 'small', icon: '02' },
  { title: 'Carnicería', sub: 'Calidad para compartir', tone: 'cat-meat', size: 'small', icon: '03' },
  { title: 'Pescadería', sub: 'Del mar a tu mesa', tone: 'cat-fish', size: 'small', icon: '04' },
  { title: 'Alimentación', sub: 'Tus imprescindibles', tone: 'cat-yellow', size: 'wide', icon: '05' },
  { title: 'Cuidado personal', sub: 'Un momento para ti', tone: 'cat-care', size: 'small', icon: '06' },
]

function Wordmark({ inverse = false }: { inverse?: boolean }) {
  return <a href="#inicio" className={`wordmark${inverse ? ' inverse' : ''}`} aria-label="Mercadona, volver al inicio"><span className="wordmark-mark">M</span><span>MERCADONA</span></a>
}

function SiteHeader() {
  return <header className="site-header"><Wordmark /><nav className="desktop-nav" aria-label="Navegación principal"><a href="#productos">Productos</a><a href="#frescos">Frescos</a><a href="#esencia">Nuestra esencia</a></nav><a className="header-cta magnetic" href="#final">Haz tu compra <ArrowUpRight size={15} /></a><a className="mobile-menu" href="#productos" aria-label="Ver secciones"><Menu size={20} /></a></header>
}

function Hero() {
  return <section className="hero" id="inicio"><div className="hero-grain" aria-hidden="true"/><div className="hero-kicker"><span className="live-dot"/> BUENO, DE AQUÍ AL LADO <span className="kicker-line"/> DESDE 1977</div><h1 className="hero-title"><span className="hero-line hero-line-one">Lo bueno</span><span className="hero-line hero-line-two"><i>de cada</i></span><span className="hero-line hero-line-three">día<span className="hero-period">.</span></span></h1><div className="hero-visual" aria-label="Bodegón de frutas y verduras frescas"><Image src="/produce-hero.png" alt="Composición de naranjas, fresas, aguacates, tomates y hojas frescas" fill priority sizes="(max-width: 700px) 100vw, 72vw" className="hero-food" /></div><div className="hero-caption"><span>01 / 04</span><span>EL SABOR DE LO COTIDIANO</span></div><a className="scroll-cue" href="#relato"><span>BAJA PARA DESCUBRIR</span><ArrowDown size={14}/></a><div className="hero-side-note">DE LO NUESTRO<br/>A TU MANERA</div></section>
}

function ScrollStory() {
  return <section className="story" id="relato"><div className="story-pin"><div className="story-topline"><span>UNA CESTA. MIL POSIBILIDADES.</span><span>02 — NUESTRA FORMA DE HACER</span></div><div className="story-image-wrap"><Image src="/produce-basket.png" alt="Cesta verde rebosante de fruta, verdura y pan" fill sizes="(max-width: 700px) 100vw, 68vw" className="basket-image"/><div className="basket-stamp">FRESCO<br/><span>Y CERCA</span></div></div><div className="story-copy story-copy-one"><span className="story-index">A / 01</span><h2>Todo empieza<br/>con una buena<br/><em>elección.</em></h2></div><div className="story-copy story-copy-two"><span className="story-index">A / 02</span><h2>Frescura<br/>en cada<br/><em>detalle.</em></h2></div><div className="story-copy story-copy-three"><span className="story-index">A / 03</span><h2>Todo lo que necesitas.<br/><em>En un mismo lugar.</em></h2></div><div className="story-bottomline"><span>HECHO PARA CADA DÍA</span><span className="story-progress"><i/></span><span>DESLIZA PARA SENTIRLO</span></div><canvas className="sequence-canvas" aria-hidden="true" data-sequence-placeholder="true" /></div></section>
}

function FreshSection() {
  return <section className="fresh-section" id="frescos"><div className="fresh-heading"><div><span className="eyebrow dark-eyebrow">03 — EN SU MEJOR MOMENTO</span><h2>Naturalmente<br/><em>fresco.</em></h2></div><p>Lo que está bueno no necesita demasiado. Solo el tiempo justo, el origen adecuado y ganas de disfrutarlo.</p></div><div className="fresh-track-viewport"><div className="fresh-track">{freshStories.map((item, index) => <article className={`fresh-panel ${item.tone}`} key={item.name}><span className="fresh-index">0{index + 1} / 04</span><div className={`fresh-crop crop-${item.crop}`}><Image src={item.image} alt={`${item.name} fresca`} fill sizes="65vw" /></div><div className="fresh-panel-copy"><span>DEL CAMPO A TU MESA</span><h3>{item.name}</h3><p>{item.note.split('\n').map((line) => <span key={line}>{line}</span>)}</p></div><span className="fresh-circle" aria-hidden="true">{item.name === 'Fresas' ? 'TEMPORADA' : 'FRESCO'}</span></article>)}</div></div><div className="fresh-footer"><span>UNIVERSO FRESCOS</span><span>DESLIZA PARA VER MÁS <ArrowRight size={14}/></span></div></section>
}

function CategorySection() {
  return <section className="categories" id="productos"><div className="categories-heading"><div><span className="eyebrow">04 — TODO ENCAJA</span><h2>Un mundo de<br/><em>cosas buenas.</em></h2></div><p>Pequeñas elecciones. Grandes días. Encuentra lo que hace especial cada momento.</p></div><div className="bento-grid">{categories.map((item, index) => <a href="#final" className={`bento-item ${item.tone} ${item.size}`} key={item.title} style={{ '--delay': `${index * 90}ms` } as React.CSSProperties}><span className="bento-index">{item.icon} <ArrowUpRight size={14}/></span><div className={`bento-art bento-art-${index + 1}`} aria-hidden="true">{index === 0 ? <Image src="/produce-hero.png" alt="" fill sizes="44vw"/> : index === 4 ? <Image src="/produce-basket.png" alt="" fill sizes="44vw"/> : <span className="bento-glyph">{['', 'PAN', 'CARNE', 'MAR', '', 'CUIDADO'][index]}</span>}</div><div className="bento-copy"><span>{item.sub}</span><h3>{item.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h3></div></a>)}</div></section>
}

function ImmersiveBreak() {
  return <section className="break-section" id="esencia"><div className="break-top"><span>05 — LO QUE NOS MUEVE</span><span>MERCADONA · DESDE 1977</span></div><div className="break-copy"><span>POCO A POCO.</span><h2>Cada día,<br/><em>mejor.</em></h2></div><div className="break-food break-food-one"><Image src="/produce-hero.png" alt="" fill sizes="35vw"/></div><div className="break-food break-food-two"><Image src="/produce-basket.png" alt="" fill sizes="28vw"/></div><div className="break-bottom"><span>CALIDAD QUE SE SIENTE</span><span>SIEMPRE CERCA</span></div><div className="break-circle" aria-hidden="true">BUENO<br/>DE AQUÍ</div></section>
}

function FinalSection() {
  return <section className="final-section" id="final"><div className="final-top"><span className="eyebrow dark-eyebrow">06 — TU DÍA, TU FORMA</span><Wordmark /></div><div className="final-copy"><h2>Tu compra.<br/><em>A tu manera.</em></h2><p>Lo bueno de cada día empieza con lo que eliges.</p><a className="final-cta magnetic" href="#inicio">Empezar mi compra <ArrowRight size={17}/></a></div><div className="final-art"><Image src="/produce-basket.png" alt="Cesta con productos frescos para llevar a casa" fill sizes="(max-width: 700px) 100vw, 55vw"/></div><footer className="site-footer"><span>© MERCADONA 2026</span><span>CONCEPTO DE REDISEÑO INDEPENDIENTE Y NO OFICIAL — SC WEBSTUDIO</span><a href="#inicio">VOLVER ARRIBA ↑</a></footer></section>
}

export default function MercadonaLanding() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    gsap.registerPlugin(ScrollTrigger)
    const lenis = reduceMotion ? null : new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 })
    const lenisRaf = lenis ? (time: number) => lenis.raf(time * 1000) : null
    if (lenis && lenisRaf) {
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(lenisRaf)
      gsap.ticker.lagSmoothing(0)
    }
    const ctx = gsap.context(() => {
      if (!reduceMotion) {
        gsap.from('.site-header', { y: -28, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.15 })
        gsap.from('.hero-line', { yPercent: 110, rotate: 2, opacity: 0, duration: 1.15, stagger: 0.12, ease: 'power4.out', delay: 0.25 })
        gsap.from('.hero-visual', { scale: 0.86, y: 90, opacity: 0, duration: 1.35, ease: 'power3.out', delay: 0.45 })
        gsap.from('.hero-kicker, .hero-caption, .scroll-cue', { opacity: 0, y: 15, duration: 0.8, stagger: 0.12, delay: 0.8 })
        gsap.to('.hero-food', { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } })
        const story = gsap.timeline({ scrollTrigger: { trigger: '.story', start: 'top top', end: 'bottom bottom', scrub: 1, pin: '.story-pin', anticipatePin: 1 } })
        story.fromTo('.story-image-wrap', { scale: 0.76, y: 80 }, { scale: 1, y: 0, duration: 0.32, ease: 'power2.out' }, 0)
          .fromTo('.story-copy-one', { opacity: 0, x: -70 }, { opacity: 1, x: 0, duration: 0.22 }, 0.12)
          .to('.story-copy-one', { opacity: 0, x: 50, duration: 0.15 }, 0.34)
          .fromTo('.story-copy-two', { opacity: 0, x: 70 }, { opacity: 1, x: 0, duration: 0.2 }, 0.36)
          .to('.story-copy-two', { opacity: 0, x: -50, duration: 0.15 }, 0.61)
          .fromTo('.story-copy-three', { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.24 }, 0.63)
          .to('.story-progress i', { scaleX: 1, ease: 'none', duration: 1 }, 0)
        const horizontal = gsap.to('.fresh-track', { xPercent: -75, ease: 'none', scrollTrigger: { trigger: '.fresh-section', start: 'top top', end: '+=2600', pin: true, scrub: 1, anticipatePin: 1 } })
        gsap.utils.toArray<HTMLElement>('.fresh-panel').forEach((panel) => gsap.from(panel.querySelector('.fresh-crop'), { scale: 0.76, rotate: -7, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: panel, start: 'left 78%', end: 'left 30%', scrub: 1, containerAnimation: horizontal } }))
        gsap.utils.toArray<HTMLElement>('.bento-item').forEach((item, index) => gsap.from(item, { y: index % 2 ? 60 : 35, opacity: 0, scale: 0.97, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 88%' } }))
        gsap.from('.break-copy', { y: 90, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.break-section', start: 'top 70%' } })
        gsap.to('.break-food-one', { xPercent: 18, rotate: 10, ease: 'none', scrollTrigger: { trigger: '.break-section', start: 'top bottom', end: 'bottom top', scrub: 1 } })
        gsap.to('.break-food-two', { xPercent: -15, yPercent: -12, rotate: -8, ease: 'none', scrollTrigger: { trigger: '.break-section', start: 'top bottom', end: 'bottom top', scrub: 1 } })
        gsap.from('.final-art', { x: 100, rotate: 5, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.final-section', start: 'top 65%' } })
        document.querySelectorAll<HTMLElement>('.magnetic').forEach((button) => {
          button.addEventListener('pointermove', (event) => { const rect = button.getBoundingClientRect(); gsap.to(button, { x: (event.clientX - rect.left - rect.width / 2) * 0.12, y: (event.clientY - rect.top - rect.height / 2) * 0.16, duration: 0.3, ease: 'power2.out' }) })
          button.addEventListener('pointerleave', () => gsap.to(button, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.4)' }))
        })
      }
    }, root)
    return () => { ctx.revert(); if (lenis && lenisRaf) { gsap.ticker.remove(lenisRaf); lenis.destroy() } }
  }, [])
  return <main className="landing" ref={root}><SiteHeader/><Hero/><ScrollStory/><FreshSection/><CategorySection/><ImmersiveBreak/><FinalSection/></main>
}
