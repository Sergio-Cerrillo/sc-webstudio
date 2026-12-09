"use client"

import { ArrowDown, ArrowRight } from "lucide-react"
import type { CSSProperties, ReactNode } from "react"
import { ClubLink, clubHref } from "./club-navigation"
import { useScrollVideo } from "./use-scroll-video"
import "./scroll-hero.css"

const tennisStart = 3.08

function updateHero(section: HTMLElement, progress: number, time: number) {
  const introOpacity = 1 - Math.max(0, Math.min(1, (progress - 0.08) / 0.16))
  section.style.setProperty("--padel-intro", String(introOpacity))
  section.dataset.sport = time >= tennisStart ? "tenis" : "padel"
}

export default function ScrollHero({ headline, navigation }: { headline: string; navigation: ReactNode }) {
  const { sectionRef, stageRef, videoRef } = useScrollVideo(0, updateHero)
  const poster = clubHref("/padel-tenis-portada.jpg")

  return (
    <section className="padel-scroll-hero" ref={sectionRef} aria-labelledby="padel-hero-title">
      <div className="padel-scroll-stage" ref={stageRef} style={{ "--padel-poster": `url(${poster})` } as CSSProperties}>
        <video
          aria-hidden="true"
          className="padel-scroll-video"
          ref={videoRef}
          src={clubHref("/animacion-padel-tenis-scroll.mp4")}
          poster={poster}
          muted
          playsInline
          preload="auto"
        />
        <div className="padel-scroll-shade" aria-hidden="true" />
        {navigation}
        <div className="padel-scroll-intro">
          <p>La Porciúncula · Mallorca</p>
          <h1 id="padel-hero-title">{headline}</h1>
          <p>Pádel indoor, tenis al aire libre y academia.</p>
        </div>
        <div className="padel-scroll-controls">
          <ClubLink className="button button-lime" href="/reservas/padel">
            Reservar pista <ArrowRight size={17} aria-hidden="true" />
          </ClubLink>
          <a className="padel-scroll-next" href="#padel-descubre-el-club">
            Descubre el club <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="padel-scroll-sport" aria-hidden="true">
          <span>Pádel indoor</span>
          <span>Tenis exterior</span>
        </div>
        <span className="padel-scroll-prompt">Desliza para ver la acción</span>
      </div>
    </section>
  )
}
