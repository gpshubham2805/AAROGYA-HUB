import { useEffect, useRef, useState } from 'react'
import './SplashScreen.css'

const STATE = {
  LOADING: 'loading',
  READY: 'ready',
  TRANSITIONING: 'transitioning',
  UNMOUNTED: 'unmounted',
}

export default function SplashScreen({
  isReady = false,
  status = 'Loading AAROGYA-HUB…',
  minimumDisplayMs = 600,
  transitionDurationMs = 200,
  onExited,
}) {
  const [state, setState] = useState(STATE.LOADING)
  const mountedAt = useRef(Date.now())
  const onExitedRef = useRef(onExited)

  useEffect(() => {
    onExitedRef.current = onExited
  }, [onExited])

  useEffect(() => {
    if (!isReady || state !== STATE.LOADING) return undefined

    const elapsed = Date.now() - mountedAt.current
    const remainingMinimum = Math.max(0, minimumDisplayMs - elapsed)
    const readyTimer = window.setTimeout(() => setState(STATE.READY), remainingMinimum)

    return () => window.clearTimeout(readyTimer)
  }, [isReady, minimumDisplayMs, state])

  useEffect(() => {
    if (state !== STATE.READY) return undefined

    const transitionTimer = window.setTimeout(() => {
      setState(STATE.TRANSITIONING)
    }, 0)

    return () => window.clearTimeout(transitionTimer)
  }, [state])

  useEffect(() => {
    if (state !== STATE.TRANSITIONING) return undefined

    const exitTimer = window.setTimeout(() => {
      setState(STATE.UNMOUNTED)
      onExitedRef.current?.()
    }, transitionDurationMs)

    return () => window.clearTimeout(exitTimer)
  }, [state, transitionDurationMs])

  if (state === STATE.UNMOUNTED) return null

  return (
    <div
      className="aarogya-splash"
      data-state={state}
      style={{ '--splash-transition-duration': `${transitionDurationMs}ms` }}
      aria-busy={state === STATE.LOADING}
    >
      <div className="aarogya-splash__content">
        <svg
          className="aarogya-splash__logo"
          viewBox="0 0 72 72"
          aria-hidden="true"
        >
          <rect width="72" height="72" rx="20" fill="currentColor" />
          <path
            d="M36 54.2C33.6 51.8 20.5 42.4 17.3 34.5C14.5 27.5 18.1 20 25.6 19.1C30 18.6 33.2 21 36 24.4C38.8 21 42 18.6 46.4 19.1C53.9 20 57.5 27.5 54.7 34.5C51.5 42.4 38.4 51.8 36 54.2Z"
            fill="none"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 36H29L32.2 30L37.2 43L41.2 35.5H51"
            fill="none"
            stroke="white"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <svg
          className="aarogya-splash__pulse"
          viewBox="0 0 184 34"
          aria-hidden="true"
        >
          <path
            className="aarogya-splash__pulse-track"
            pathLength="100"
            d="M2 18H48L57 18L64 7L74 29L85 13L92 18H182"
          />
          <path
            className="aarogya-splash__pulse-signal"
            pathLength="100"
            d="M2 18H48L57 18L64 7L74 29L85 13L92 18H182"
          />
        </svg>

        <p className="aarogya-splash__status" aria-live="polite" aria-atomic="true">
          {status}
        </p>
      </div>
    </div>
  )
}
