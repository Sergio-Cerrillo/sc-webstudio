"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const asset = "/propuestas/mercadona"
const categories = [
  { title: "Frutas y verduras", note: "El color de cada día" },
  { title: "Panadería", note: "El placer de lo recién hecho" },
  { title: "Carnicería", note: "Para tus mejores recetas" },
  { title: "Pescadería", note: "Un poco de mar en tu mesa" },
  { title: "Alimentación", note: "Tus imprescindibles" },
  { title: "Cuidado personal", note: "También un momento para ti" },
]
const fruits = ["Fresas", "Aguacates", "Naranjas", "Tomates"]

export function Wordmark() {
  return <a href="#mc-inicio" className="mc-brand" aria-label="Mercadona, volver al inicio">
    <span className="mc-mark" aria-hidden="true">m</span>MERCADONA
  </a>
}

function Story() {
  return <section className="mc-story" id="relato" aria-labelledby="mc-story-title">
    <div className="mc-story-heading" id="inicio">
      <p className="mc-eyebrow" data-reveal>UNA CESTA. MIL POSIBILIDADES.</p>
      <h2 className="mc-display" id="mc-story-title">
        <span className="mc-line"><span data-reveal-line>Abre</span></span>
        <span className="mc-line"><em data-reveal-line>el apetito.</em></span>
      </h2>
      <p className="mc-story-note" data-reveal>Para esos pequeños planes<br />que saben a mucho.</p>
      <a href="#frescos" className="mc-text-link" data-reveal>Descubre lo bueno <ArrowDown size={17} /></a>
    </div>
    <figure className="mc-story-photo">
      <div className="mc-story-image">
        <Image unoptimized src={`${asset}/produce-basket.png`} alt="Una bolsa verde llena de pan, fruta y verdura fresca junto a una ventana" fill sizes="(max-width: 700px) 85vw, 45vw" />
      </div>
      <figcaption><span>De lo cotidiano.</span><span>A lo extraordinario.</span></figcaption>
    </figure>
    <span className="mc-story-rule" aria-hidden="true" />
  </section>
}

function Fresh() {
  return <section className="mc-fresh" id="frescos" aria-labelledby="mc-fresh-title">
    <div className="mc-fresh-pin">
      <div className="mc-fresh-frame">
        <Image unoptimized src={`${asset}/produce-hero.png`} alt="Naranjas, fresas, aguacates, pan y tomates enmarcan una mesa de color crema" fill sizes="100vw" className="mc-fresh-image" />
      </div>
      <div className="mc-fresh-heading">
        <p className="mc-eyebrow">EN SU MEJOR MOMENTO</p>
        <h2 className="mc-display" id="mc-fresh-title">
          <span className="mc-line"><span>El color</span></span>
          <span className="mc-line"><em>del sabor.</em></span>
        </h2>
        <p>Tan fresco que casi lo sientes.</p>
      </div>
      <ul className="mc-fruit-list" aria-label="Nuestra selección de frescos">
        {fruits.map((fruit, index) => <li key={fruit} data-active={index === 0 ? "true" : "false"}><span>{fruit}</span><i aria-hidden="true" /></li>)}
      </ul>
    </div>
  </section>
}

function Categories() {
  return <section className="mc-categories" id="productos" aria-labelledby="mc-products-title">
    <header className="mc-categories-heading">
      <div>
        <p className="mc-eyebrow" data-reveal>TODO LO QUE TE GUSTA</p>
        <h2 className="mc-display" id="mc-products-title">
          <span className="mc-line"><span data-reveal-line>Se te va a</span></span>
          <span className="mc-line"><em data-reveal-line>antojar todo.</em></span>
        </h2>
      </div>
      <p className="mc-categories-note" data-reveal>Para improvisar una cena.<br />Para alargar la sobremesa.<br />Para disfrutar a tu manera.</p>
    </header>
    <div className="mc-category-layout">
      <div className="mc-category-photo">
        <Image unoptimized src={`${asset}/produce-hero.png`} alt="Una selección de frutas, hortalizas y pan recién hecho" fill sizes="(max-width: 700px) 88vw, 42vw" />
        <span>Lo bueno empieza aquí.</span>
      </div>
      <div className="mc-category-list">
        {categories.map((category, index) => <a className="mc-category-row" href="#mc-online" key={category.title}>
          <span className="mc-category-number" aria-hidden="true">0{index + 1}</span>
          <div><h3>{category.title}</h3><p>{category.note}</p></div>
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>)}
      </div>
    </div>
  </section>
}

function Manifesto() {
  return <section className="mc-manifesto" id="esencia" aria-labelledby="mc-manifesto-title">
    <span className="mc-manifesto-orbit" aria-hidden="true" />
    <p className="mc-eyebrow" data-reveal>CALIDAD QUE SE SIENTE</p>
    <h2 className="mc-display" id="mc-manifesto-title">
      <span className="mc-line"><span data-reveal-line>Qué bien</span></span>
      <span className="mc-line"><em data-reveal-line>elegir bien.</em></span>
    </h2>
    <a className="mc-text-link" href="#mc-online" data-reveal>Ahora, a tu cesta <ArrowDown size={17} /></a>
  </section>
}

export function FinalSection() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    const motion = gsap.matchMedia()
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.from(".mc-final .mc-line > *", { yPercent: 115, rotate: 2, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 85%", end: "clamp(top 25%)", scrub: 0.45 } })
        gsap.from(".mc-final-action", { y: 25, opacity: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 60%", end: "clamp(top 20%)", scrub: 0.35 } })
      }, root)
      return () => context.revert()
    })
    return () => motion.revert()
  }, [])

  return <section className="mc-final" id="final" ref={root} aria-labelledby="mc-final-title">
    <div className="mc-final-top"><Wordmark /><span className="mc-eyebrow">TU COMPRA ONLINE</span></div>
    <div className="mc-final-copy">
      <h2 className="mc-display" id="mc-final-title">
        <span className="mc-line"><span>Llena tu cesta.</span></span>
        <span className="mc-line"><em>Estrena tu día.</em></span>
      </h2>
      <div className="mc-final-action">
        <p>Lo bueno de cada día.<br />Ahora, a tu manera.</p>
        <button className="mc-final-cta" type="button" aria-disabled="true" aria-describedby="mc-demo">Empezar mi compra online <ArrowRight size={19} /></button>
      </div>
    </div>
    <footer className="mc-final-footer"><span>Concepto independiente · SC WebStudio</span><a href="#mc-inicio">Volver al inicio <ArrowUpRight size={14} /></a></footer>
    <p id="mc-demo" className="sr-only">Propuesta visual independiente, no afiliada a Mercadona. La compra online no está habilitada en esta demostración.</p>
  </section>
}

export default function MercadonaLandings() {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const motion = gsap.matchMedia()
    motion.add("(prefers-reduced-motion: no-preference) and (min-height: 500px)", () => {
      const context = gsap.context(() => {
        // Every entrance is reversible and follows the scroll. No pin spacers:
        // native sticky gives anchors and reverse scrolling stable positions.
        gsap.utils.toArray<HTMLElement>(".mc-story, .mc-categories, .mc-manifesto").forEach((section) => {
          const lines = section.querySelectorAll("[data-reveal-line]")
          const details = section.querySelectorAll("[data-reveal]")
          gsap.from(lines, { yPercent: 110, rotate: 2, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 85%", end: "top 28%", scrub: 0.4 } })
          gsap.from(details, { y: 18, opacity: 0, stagger: 0.06, ease: "none", scrollTrigger: { trigger: section, start: "top 78%", end: "top 28%", scrub: 0.35 } })
        })
        gsap.fromTo(".mc-story-image", { clipPath: "inset(10% 8% 0% 8% round 180px 180px 4px 4px)", y: 40 }, { clipPath: "inset(0% 0% 0% 0% round 180px 180px 4px 4px)", y: 0, ease: "power2.out", scrollTrigger: { trigger: ".mc-story", start: "top 85%", end: "top 10%", scrub: 0.5 } })
        gsap.fromTo(".mc-story-image img", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".mc-story", start: "top bottom", end: "bottom top", scrub: 0.5 } })
        const labels = gsap.utils.toArray<HTMLElement>(".mc-fruit-list li")
        const fresh = gsap.timeline({ scrollTrigger: {
          trigger: ".mc-fresh", start: "top top", end: "bottom bottom", scrub: 0.5,
          onUpdate: (self) => {
            const active = Math.min(labels.length - 1, Math.floor(self.progress * labels.length))
            labels.forEach((label, index) => { label.dataset.active = String(index === active) })
          },
        } })
        fresh.fromTo(".mc-fresh-frame", { clipPath: "inset(7% 9% round 220px)" }, { clipPath: "inset(0% 0% round 0px)", duration: 1, ease: "power2.inOut" }, 0)
          .fromTo(".mc-fresh-image", { scale: 1.16 }, { scale: 1, duration: 1, ease: "none" }, 0)
          .from(".mc-fresh-heading .mc-line > *", { yPercent: 115, stagger: 0.08, duration: 0.32, ease: "power3.out" }, 0)
          .from(".mc-fruit-list", { y: 12, opacity: 0, duration: 0.25 }, 0.12)
        gsap.fromTo(".mc-category-photo", { clipPath: "inset(12% 0% 0% 0% round 4px)" }, { clipPath: "inset(0% round 4px)", ease: "power2.out", scrollTrigger: { trigger: ".mc-category-layout", start: "top 92%", end: "top 35%", scrub: 0.45 } })
        gsap.utils.toArray<HTMLElement>(".mc-category-row").forEach((row) => {
          gsap.from(row, { y: 32, opacity: 0, ease: "power2.out", scrollTrigger: { trigger: row, start: "top 95%", end: "top 72%", scrub: 0.4 } })
        })
        gsap.fromTo(".mc-manifesto-orbit", { scale: 0.75, rotate: -18 }, { scale: 1.2, rotate: 18, ease: "none", scrollTrigger: { trigger: ".mc-manifesto", start: "top bottom", end: "bottom top", scrub: 0.6 } })
      }, root)
      return () => context.revert()
    })
    return () => motion.revert()
  }, [])
  return <div className="mc-landings" ref={root}><Story /><Fresh /><Categories /><Manifesto /></div>
}
