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
    let nearby = !("IntersectionObserver" in window)
    let started = false

    function syncFrame() {
      frame = 0
      if (!section || !stage || !video || !nearby || document.hidden || section.dataset.scrub !== "true") return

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
      if (!frame && nearby && !document.hidden && section?.dataset.scrub === "true") frame = requestAnimationFrame(syncFrame)
    }

    function updateAvailability() {
      if (!section || !video) return
      const enabled = !motion.matches && !video.error && video.readyState >= 2 &&
        Number.isFinite(video.duration) && video.duration > 0
      section.dataset.scrub = String(enabled)
      if (enabled) scheduleFrame()
    }

    function updateLoading() {
      if (!video || !nearby || document.hidden || motion.matches) return
      if (!started) {
        // Before the hero expands, the next poster can be within the margin of the initial viewport.
        if (entryRatio > 0 && window.scrollY === 0) return
        started = true
        video.preload = "auto"
        video.load()
      }
      scheduleFrame()
    }

    function onMotionChange() {
      updateAvailability()
      updateLoading()
    }

    const observer = "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting
      updateLoading()
    }, { rootMargin: "240px 0px" }) : undefined
    observer?.observe(section)
    updateAvailability()
    updateLoading()
    video.addEventListener("loadeddata", updateAvailability)
    video.addEventListener("error", updateAvailability)
    video.addEventListener("seeked", scheduleFrame)
    motion.addEventListener("change", onMotionChange)
    document.addEventListener("visibilitychange", updateLoading)
    window.addEventListener("scroll", updateLoading, { passive: true })
    window.addEventListener("resize", scheduleFrame)

    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      document.removeEventListener("visibilitychange", updateLoading)
      video.removeEventListener("loadeddata", updateAvailability)
      video.removeEventListener("error", updateAvailability)
      video.removeEventListener("seeked", scheduleFrame)
      motion.removeEventListener("change", onMotionChange)
      window.removeEventListener("scroll", updateLoading)
      window.removeEventListener("resize", scheduleFrame)
    }
  }, [entryRatio, onProgress, endOffsetRatio])

  return { sectionRef, stageRef, videoRef }
}
