"use client";

import { useEffect, useRef, useState } from 'react'
import './Film.css'

type FilmProps = {
  videoSrc: string
  trackId: string
}

/** A decorative film whose playhead follows the native document scroll. */
export default function Film({ videoSrc, trackId }: FilmProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [motionAllowed, setMotionAllowed] = useState(false)
  const [userEnabled, setUserEnabled] = useState<boolean | null>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const filmEnabled = motionAllowed && !failed && userEnabled !== false

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      const allowed = !media.matches && navigator.onLine && !connection?.saveData
      if (!allowed) setReady(false)
      setMotionAllowed(allowed)
    }
    update()
    media.addEventListener('change', update)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      media.removeEventListener('change', update)
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !filmEnabled) return

    let frame = 0
    let target = 0
    let current = 0
    let initialized = false
    let disposed = false
    let lastTime = 0
    let seekFailures = 0
    let seekingFrames = 0

    const progress = () => {
      const track = document.getElementById(trackId)
      if (!track) return 0
      const rect = track.getBoundingClientRect()
      const distance = Math.max(1, rect.height - window.innerHeight)
      return Math.max(0, Math.min(1, -rect.top / distance))
    }

    const tick = (time: number) => {
      frame = 0
      if (disposed || !Number.isFinite(video.duration) || video.duration <= 0) return
      target = progress() * Math.max(0, video.duration - 0.04)
      if (video.seeking) {
        seekingFrames += 1
        if (seekingFrames > 180) {
          setReady(false)
          setFailed(true)
          return
        }
      } else {
        seekingFrames = 0
      }
      if (!initialized) {
        current = target
        initialized = true
      } else {
        const elapsed = Math.min(64, time - (lastTime || time))
        current += (target - current) * (1 - Math.exp(-elapsed / 120))
      }
      lastTime = time
      // Serializing seeks avoids flooding the decoder when the user scrolls quickly.
      if (!video.seeking && Math.abs(video.currentTime - current) > 0.025) {
        try {
          video.currentTime = current
          seekFailures = 0
        } catch {
          seekFailures += 1
          if (seekFailures >= 2) {
            setReady(false)
            setFailed(true)
            return
          }
        }
      }
      if (video.seeking || Math.abs(target - current) > 0.015 || (!video.seeking && Math.abs(video.currentTime - target) > 0.04)) {
        frame = requestAnimationFrame(tick)
      }
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const onLoaded = () => {
      setReady(true)
      schedule()
    }
    const onError = () => {
      setReady(false)
      setFailed(true)
    }
    video.addEventListener('loadeddata', onLoaded)
    const onSeeked = () => {
      seekingFrames = 0
      seekFailures = 0
      schedule()
    }
    video.addEventListener('seeked', onSeeked)
    video.addEventListener('error', onError)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    if (video.error) onError()
    else if (video.readyState >= 2) onLoaded()
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      video.removeEventListener('loadeddata', onLoaded)
      video.removeEventListener('seeked', onSeeked)
      video.removeEventListener('error', onError)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [filmEnabled, trackId, videoSrc])

  return (
    <>
      <div className={`landing-film${userEnabled === false || failed ? ' is-still' : ''}`} aria-hidden="true">
        <div className="landing-film__poster" />
        {filmEnabled && (
          <video
            ref={videoRef}
            className={`landing-film__video${ready ? ' is-ready' : ''}`}
            src={videoSrc}
            preload="auto"
            muted
            playsInline
            tabIndex={-1}
          />
        )}
        <div className="landing-film__shade" />
      </div>
      {motionAllowed && (
        <button
          className="landing-film__toggle"
          type="button"
          disabled={failed}
          onClick={() => {
            setReady(false)
            setUserEnabled(!filmEnabled)
          }}
        >
          {failed ? 'Film unavailable' : filmEnabled ? 'Use still image' : 'Enable film'}
        </button>
      )}
    </>
  )
}
