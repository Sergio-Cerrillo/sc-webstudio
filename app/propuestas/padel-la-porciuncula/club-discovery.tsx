"use client"

import { ArrowRight } from "lucide-react"
import type { CSSProperties } from "react"
import { ClubLink, clubHref } from "./club-navigation"
import { useScrollVideo } from "./use-scroll-video"

export default function ClubDiscovery() {
  const { sectionRef, stageRef, videoRef } = useScrollVideo(0.35)
  const poster = clubHref("/club-portada.jpg")

  return (
    <section className="club-discovery" id="padel-descubre-el-club" aria-labelledby="padel-club-title" ref={sectionRef}>
      <div className="padel-video-stage" ref={stageRef} style={{ "--padel-video-poster": `url(${poster})` } as CSSProperties}>
        <video
          aria-hidden="true"
          ref={videoRef}
          src={clubHref("/club-animacion-scroll.mp4")}
          poster={poster}
          muted
          playsInline
          preload="auto"
        />
        <div className="club-discovery-copy">
          <p className="eyebrow">LAS INSTALACIONES · MALLORCA</p>
          <h2 id="padel-club-title">Descubre<br /> <span>el club.</span></h2>
          <p>Recorre las pistas cubiertas de La Porciúncula y descubre dónde empieza tu próximo partido.</p>
          <ClubLink className="text-link" href="/club">
            Conoce las instalaciones <ArrowRight size={16} aria-hidden="true" />
          </ClubLink>
        </div>
      </div>
    </section>
  )
}
