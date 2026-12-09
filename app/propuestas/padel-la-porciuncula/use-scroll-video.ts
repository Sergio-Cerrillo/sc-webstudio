"use client"

import { useEffect, useRef } from "react"

export function useScrollVideo(
  entryRatio = 0,
  onProgress?: (section: HTMLElement, progress: number, time: number, frameReady: boolean) => void,
  endOffsetRatio = 0.96,
) {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    const video = videoRef.current
    if (!section || !stage || !video) return

    const motion = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 480px)")
    let frame = 0

    function syncFrame() {
      frame = 0
      if (!section || !stage || !video || section.dataset.scrub !== "true") return

      const bounds = section.getBoundingClientRect()
      const height = stage.offsetHeight
      const entry = height * entryRatio
      // Positive offsets continue playback during the exit, negative ones finish while pinned.
      const start = window.scrollY + bounds.top - entry
      const available = document.documentElement.scrollHeight - window.innerHeight - start
      const travel = Math.min(bounds.height - height + entry + height * endOffsetRatio, available)
      if (travel <= 0) return

      const progress = Math.max(0, Math.min(1, (entry - bounds.top) / travel))
      const target = progress * Math.max(0, video.duration - 1 / 24)
      const needsSeek = Math.abs(video.currentTime - target) >= 1 / 48
      onProgress?.(section, progress, target, !video.seeking && !needsSeek)

      // Finish the in-flight seek before asking the decoder for the latest frame.
      if (!video.seeking && needsSeek)
        video.currentTime = target
    }

    function scheduleFrame() {
      if (!frame) frame = requestAnimationFrame(syncFrame)
    }

    function updateAvailability() {
      if (!section || !video) return
      const enabled = !motion.matches && !video.error && video.readyState >= 2 &&
        Number.isFinite(video.duration) && video.duration > 0
      section.dataset.scrub = String(enabled)
      if (enabled) scheduleFrame()
    }

    updateAvailability()
    video.addEventListener("loadeddata", updateAvailability)
    video.addEventListener("error", updateAvailability)
    video.addEventListener("seeked", scheduleFrame)
    motion.addEventListener("change", updateAvailability)
    window.addEventListener("scroll", scheduleFrame, { passive: true })
    window.addEventListener("resize", scheduleFrame)

    return () => {
      cancelAnimationFrame(frame)
      video.removeEventListener("loadeddata", updateAvailability)
      video.removeEventListener("error", updateAvailability)
      video.removeEventListener("seeked", scheduleFrame)
      motion.removeEventListener("change", updateAvailability)
      window.removeEventListener("scroll", scheduleFrame)
      window.removeEventListener("resize", scheduleFrame)
    }
  }, [entryRatio, onProgress, endOffsetRatio])

  return { sectionRef, stageRef, videoRef }
}
