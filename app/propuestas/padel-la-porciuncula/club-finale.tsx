"use client"

import { ArrowRight } from "lucide-react"
import type { CSSProperties } from "react"
import { ClubLink, clubHref } from "./club-navigation"
import { useScrollVideo } from "./use-scroll-video"

function updateFinale(section: HTMLElement, progress: number, _time: number, frameReady: boolean) {
  section.toggleAttribute("data-finale-revealed", progress === 1 && frameReady)
}

export default function ClubFinale() {
  const { sectionRef, stageRef, videoRef } = useScrollVideo(0.35, updateFinale, -0.32)
  const poster = clubHref("/padel-cierre-portada.jpg")

  return (
    <section className="club-finale" aria-labelledby="padel-finale-title" ref={sectionRef}>
      <div className="padel-video-stage" ref={stageRef} style={{ "--padel-video-poster": `url(${poster})` } as CSSProperties}>
        <video
          aria-hidden="true"
          ref={videoRef}
          src={clubHref("/padel-cierre-scroll.mp4")}
          poster={poster}
          muted
          playsInline
          preload="auto"
        />
        <div className="final-cta">
          <p className="eyebrow">PÁDEL INDOOR LA PORCIÚNCULA · MALLORCA</p>
          <h2 id="padel-finale-title">TU CLUB.<br /><span>TU JUEGO.</span></h2>
          <div>
            <ClubLink href="/reservas/padel" className="button button-lime">Reserva tu pista <ArrowRight size={16} aria-hidden="true" /></ClubLink>
            <ClubLink href="/academia" className="text-link">Quiero entrenar <ArrowRight size={16} aria-hidden="true" /></ClubLink>
          </div>
        </div>
      </div>
    </section>
  )
}
