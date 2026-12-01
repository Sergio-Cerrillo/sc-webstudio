'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AudioLines, Heart, LockKeyhole, Music2, Snowflake, Sparkles, X } from 'lucide-react'

type Letter = { day: number; title: string; emoji: string; body: string }
const motifs = ['✦', '♥', '❄', '✧', '✶', '♡']
const snowflakes = Array.from({ length: 34 }, (_, index) => ({ left: `${(index * 37 + 9) % 100}%`, delay: `${(index % 12) * -1.7}s`, duration: `${12 + (index % 9) * 2}s`, size: `${5 + index % 8}px` }))

function madridToday() {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date())
  const values = Object.fromEntries(p.filter((x) => x.type !== 'literal').map((x) => [x.type, Number(x.value)]))
  return values.year === 2026 && values.month === 12 ? values.day : values.year > 2026 || (values.year === 2026 && values.month > 12) ? 24 : 0
}

export default function Page() {
  const reduceMotion = useReducedMotion()
  const [today, setToday] = useState(0)
  const [opened, setOpened] = useState<number[]>([])
  const [active, setActive] = useState<Letter | null>(null)
  const [lockedMessage, setLockedMessage] = useState(false)
  const lockedMessageTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const showLockedMessage = useCallback(() => {
    if (lockedMessageTimer.current) clearTimeout(lockedMessageTimer.current)
    setLockedMessage(true)
    lockedMessageTimer.current = setTimeout(() => setLockedMessage(false), 6000)
  }, [])

  useEffect(() => () => {
    if (lockedMessageTimer.current) clearTimeout(lockedMessageTimer.current)
  }, [])

  const [now, setNow] = useState(0)
  const [music, setMusic] = useState(false)
  const [celebrate, setCelebrate] = useState(false)
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null)

  useEffect(() => {
    setToday(madridToday())
    setNow(Date.now())
    try { setOpened(JSON.parse(localStorage.getItem('yolanda-advent-opened') || '[]').filter((x: unknown) => Number.isInteger(x) && Number(x) >= 1 && Number(x) <= 24)) } catch { setOpened([]) }
    const timer = window.setInterval(() => { setToday(madridToday()); setNow(Date.now()) }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!music) { audioContext?.close(); setAudioContext(null); return }
    const context = new AudioContext()
    setAudioContext(context)
    const notes = [392, 440, 523.25, 440, 349.23, 392, 440, 392]
    const play = () => {
      if (context.state === 'closed') return
      const oscillator = context.createOscillator(); const gain = context.createGain()
      oscillator.type = 'sine'; oscillator.frequency.value = notes[Math.floor(Math.random() * notes.length)]
      gain.gain.setValueAtTime(0.0001, context.currentTime); gain.gain.exponentialRampToValueAtTime(0.035, context.currentTime + 0.08); gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 1.3)
      oscillator.connect(gain); gain.connect(context.destination); oscillator.start(); oscillator.stop(context.currentTime + 1.35)
    }
    play(); const interval = window.setInterval(play, 950)
    return () => { window.clearInterval(interval); context.close() }
  }, [music])

  const remaining = useMemo(() => {
    if (!today || today >= 24) return null
    const nowDate = new Date(now || Date.now())
    const madrid = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(nowDate)
    const target = new Date(`${madrid}T00:00:00+01:00`)
    target.setDate(target.getDate() + 1)
    const difference = Math.max(0, target.getTime() - nowDate.getTime())
    return { hours: Math.floor(difference / 3600000), minutes: Math.floor(difference % 3600000 / 60000), seconds: Math.floor(difference % 60000 / 1000) }
  }, [today, now])

  const openLetter = useCallback(async (day: number) => {
    if (day > today) { showLockedMessage(); return }
    try {
      const response = await fetch(`/rizos-te-amo/api/letter/${day}`, { cache: 'no-store' })
      if (!response.ok) { showLockedMessage(); return }
      const letter: Letter = await response.json()
      setActive(letter)
      if (!opened.includes(day)) {
        const next = [...opened, day].sort((a, b) => a - b)
        setOpened(next); localStorage.setItem('yolanda-advent-opened', JSON.stringify(next))
      }
      if (day === 24) { setCelebrate(true); window.setTimeout(() => setCelebrate(false), 5200) }
    } catch { showLockedMessage() }
  }, [today, opened, showLockedMessage])

  const closeLetter = () => setActive(null)

  return (
    <main className="advent-page">
      <div className="paper-grain" aria-hidden="true" />
      <div className="snow-layer" aria-hidden="true">{snowflakes.map((flake, i) => <span key={i} style={{ left: flake.left, animationDelay: flake.delay, animationDuration: flake.duration, fontSize: flake.size }}>✧</span>)}</div>
      <header className="site-header">
        <div className="garland" aria-hidden="true"><span>✦</span><i /><span>✧</span><i /><span>✦</span><i /><span>✧</span><i /><span>✦</span></div>
        <button className={`music-toggle ${music ? 'is-playing' : ''}`} onClick={() => setMusic(!music)} aria-pressed={music} aria-label={music ? 'Desactivar música' : 'Activar música navideña'}>
          {music ? <AudioLines size={15} /> : <Music2 size={15} />} <span>{music ? 'Música encendida' : 'Un poco de música'}</span>
        </button>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <div className="eyebrow"><span /> DICIEMBRE · 2026 <span /></div>
        <h1 id="page-title">24 días de <em>amor</em><br className="mobile-break" /> contigo</h1>
        <p className="subtitle">Un diciembre mágico para nosotros, Yolanda.</p>
        <div className="intro-note">
          <span className="note-heart">♥</span>
          <p>Este año quiero regalarte algo más que regalos: momentos, risas, abrazos y recuerdos juntos. Cada día de diciembre encontrarás una pequeña sorpresa que he preparado para nosotros. Te quiero.</p>
          <span className="signature">— Sergio <span>♥</span></span>
        </div>
        <div className="string-lights" aria-hidden="true">{Array.from({ length: 13 }, (_, i) => <i key={i} className={`bulb bulb-${i % 4}`} />)}</div>
      </section>

      <section className="calendar-section" aria-label="Calendario de Adviento">
        <div className="calendar-heading"><span className="heading-line" /><span className="heading-ornament">✧</span><h2>Un sobre para cada día</h2><span className="heading-ornament">✧</span><span className="heading-line" /></div>
        <p className="calendar-hint">Pulsa el sobre de hoy para descubrir tu sorpresa</p>
        <div className="envelope-grid">
          {Array.from({ length: 24 }, (_, index) => {
            const day = index + 1; const locked = day > today; const wasOpened = opened.includes(day); const isToday = day === today
            return <motion.button key={day} className={`envelope envelope-${index % 6} ${locked ? 'locked' : 'unlocked'} ${isToday ? 'today' : ''} ${wasOpened ? 'was-opened' : ''}`} onClick={() => openLetter(day)} aria-label={locked ? `Día ${day}, carta cerrada` : `Abrir carta del día ${day}${wasOpened ? ', ya leída' : ''}`} whileHover={locked || reduceMotion ? undefined : { y: -5, rotate: index % 2 ? 1.5 : -1.5, scale: 1.035 }} whileTap={locked || reduceMotion ? undefined : { scale: 0.96 }}>
              <span className="env-topline" />
              <span className="env-number">{String(day).padStart(2, '0')}</span>
              <span className="env-stamp" aria-hidden="true">{locked ? <LockKeyhole size={14} /> : wasOpened ? <Heart size={15} fill="currentColor" /> : <span>{motifs[index % motifs.length]}</span>}</span>
              <span className="env-fold" aria-hidden="true" />
              <span className="env-day">{locked ? 'con cariño' : wasOpened ? 'leída con amor' : isToday ? 'abre hoy' : 'para ti'}</span>
            </motion.button>
          })}
        </div>

        {remaining && <div className="countdown"><span className="countdown-sparkle">✧</span><div><span className="countdown-label">La próxima sorpresa llega en</span><strong>{String(remaining.hours).padStart(2, '0')}<small> h</small> : {String(remaining.minutes).padStart(2, '0')}<small> min</small> : {String(remaining.seconds).padStart(2, '0')}<small> s</small></strong></div><span className="countdown-sparkle">✧</span></div>}
        <div className="progress-card"><div className="progress-copy"><span>Nuestra Navidad juntos</span><strong>{opened.length} <i>de</i> 24 <i>momentos</i></strong></div><div className="progress-track" role="progressbar" aria-label="Momentos descubiertos" aria-valuenow={opened.length} aria-valuemin={0} aria-valuemax={24}><span style={{ width: `${opened.length / 24 * 100}%` }} /></div><span className="progress-holly" aria-hidden="true">✦</span></div>
      </section>

      <footer className="site-footer"><span className="footer-rule" /><p>Hecho con amor, exclusivamente para Yolanda. <span>— Sergio</span></p><Heart className="footer-heart" size={15} fill="currentColor" aria-label="con amor" /><span className="footer-rule" /></footer>
      <div className="corner-sprig sprig-left" aria-hidden="true">✦<span>⌁</span>✧</div><div className="corner-sprig sprig-right" aria-hidden="true">✧<span>⌁</span>✦</div>

      <div className="toast-container">
        <AnimatePresence>{lockedMessage && <motion.div className="toast-message" role="status" initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduceMotion ? 0 : 12 }}>
          <p>¡Todavía no, mi amor! Las mejores sorpresas necesitan un poquito de paciencia. <span aria-hidden="true">♥</span></p>
          <button className="dismiss-toast" onClick={() => setLockedMessage(false)} aria-label="Cerrar aviso"><X size={18} /></button>
        </motion.div>}</AnimatePresence>
      </div>

      <AnimatePresence>{active && <motion.div className="letter-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeLetter}>
        <motion.div className="letter-scene" role="dialog" aria-modal="true" aria-labelledby="letter-title" onClick={(event) => event.stopPropagation()} initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.76, y: 50 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.86, y: 20 }} transition={{ type: 'spring', stiffness: 150, damping: 19 }}>
          <button className="close-letter" onClick={closeLetter} aria-label="Cerrar carta"><X size={18} /></button>
          <div className="letter-envelope" aria-hidden="true"><div className="letter-envelope-back" /><motion.div className="letter-flap" initial={reduceMotion ? false : { rotateX: 0 }} animate={{ rotateX: 180 }} transition={{ duration: 0.7, delay: 0.35 }} /><motion.div className="wax-seal" initial={{ scale: 1, opacity: 1 }} animate={{ scale: [1, 1.22, 0], opacity: [1, 1, 0] }} transition={{ duration: 0.45, delay: 0.24 }}>♥</motion.div></div>
          <motion.article className="love-letter" initial={reduceMotion ? false : { y: 105, opacity: 0, rotate: 1 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ duration: 0.85, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <span className="letter-kicker">UNA CARTA PARA TI · DÍA {String(active.day).padStart(2, '0')}</span><span className="letter-emoji">{active.emoji}</span><h2 id="letter-title">{active.title}</h2><span className="letter-divider">✦　♥　✦</span><p>{active.body}</p><span className="letter-signature">Con todo mi amor,<br /><em>Sergio</em></span>
            <button className="save-moment" onClick={closeLetter}><Heart size={15} fill="currentColor" /> Guardar este momento</button>
          </motion.article>
          {!reduceMotion && <div className="celebration-particles" aria-hidden="true">{Array.from({ length: active.day === 24 ? 40 : 18 }, (_, i) => <i key={i} style={{ '--i': i } as React.CSSProperties}>{i % 3 === 0 ? '♥' : i % 3 === 1 ? '✦' : '❄'}</i>)}</div>}
        </motion.div>
      </motion.div>}</AnimatePresence>
      <AnimatePresence>{celebrate && <motion.div className="final-celebration" aria-hidden="true" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>{Array.from({ length: 56 }, (_, i) => <i key={i} style={{ left: `${(i * 41 + 7) % 100}%`, animationDelay: `${i % 10 * 0.09}s`, '--drift': `${(i % 7 - 3) * 22}px` } as React.CSSProperties}>{i % 2 ? '♥' : '✦'}</i>)}</motion.div>}</AnimatePresence>
      <div className="sr-only" aria-live="polite">{audioContext && music ? 'Música navideña activada' : ''}<Sparkles size={1} /><Snowflake size={1} /></div>
    </main>
  )
}
