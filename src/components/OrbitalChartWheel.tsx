import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ChartCard, SHORT } from './survey-charts'
import { QUESTIONS } from '../data/survey-data'

/**
 * Orbital chart wheel — the Graph.md "orbital image wheel" mechanic, re-skinned:
 * the 10 survey chart cards orbit a large (mostly off-screen) circle inside a
 * sticky viewport. The card in the focus zone at the top of the circle is
 * sharp and full-strength; the others are blurred, dimmed, desaturated and
 * shrunk as they travel.
 *
 * The wheel is driven ONLY by the ‹ › buttons (no scroll-scrub). Each press
 * rotates exactly one card step (1/10 of a turn), so the wrap-around
 * (10 → 1 or 1 → 10) is a short step, never a whole spin.
 *
 * Only the ANIMATION was copied from the reference — no images, labels or
 * brand of it. Cards, labels, colours and type are this site's own.
 *
 * Phones and prefers-reduced-motion: no orbit — a single centered card with
 * the same ‹ › controls.
 */

const TOTAL = QUESTIONS.length // 10

// Depth is kept fairly strong so the neighbouring cards clearly recede behind
// the focused one — with wide cards on a compact orbit, a soft fade lets
// cards pile up on top of each other and the wheel reads as a mess.
const BLUR = 3 // out-of-focus blur
const DIM = 34 // out-of-focus cards recede to a darker back layer
const BRIGHTNESS_BOOST = 18
const DARKNESS_STRENGTH = 1.35
const MIN_SATURATION = 45
const SATURATION_STRENGTH = 0.8
const FOCUS_SPREAD = 0.34
const SCALE_EFFECT = 0.05
const CROP_RATIO = 0.8 // focused card sits lower, clear of the notes above
const STEP_SECONDS = 0.58 // one card-step tween duration
const STEP_COOLDOWN = 200 // ms a button stays "clicked" before it can fire again

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function shortestAngleDistance(a: number, b: number) {
  const full = Math.PI * 2
  const raw = ((a - b + Math.PI) % full) - Math.PI
  const normalized = raw < -Math.PI ? raw + full : raw
  return Math.abs(normalized)
}

const prefersReducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function OrbitalChartWheel() {
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const wheelRef = useRef<HTMLDivElement>(null)
  const rotTweenRef = useRef<gsap.core.Tween | null>(null)
  // Live rotation (radians) of the wheel. Card i sits at the top anchor when
  // rotation ≡ π/2 − i·(2π/N) (mod 2π), so it starts at π/2 with card 01 up.
  const rotRef = useRef(Math.PI / 2)
  // The latest card-update fn (assigned by the layout effect below); step()
  // calls it with a rotation value so rapid clicks chain onto the in-flight
  // tween instead of restarting from a stale pose.
  const applyRef = useRef<(rotation: number) => void>(() => {})
  // 0.2s click gate: ignore presses until STEP_COOLDOWN ms have passed since
  // the last accepted one, so a held-down or spam-clicked ‹ › can't fire a
  // new step every frame. A click that lands during the cooldown is dropped.
  const lastStepAt = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const [viewportWidth, setViewportWidth] = useState(1200)
  const [staticMode, setStaticMode] = useState(false)

  // Orbit radius: one card step is 36° on the circle, so the immediate
  // neighbours (±36°) sit ~0.59×radius beside the focused card. Kept tight
  // (1.2× viewport, capped 2000px) so the neighbours stay close beside the
  // focused card instead of floating way out at the edges — they're blurred
  // + dimmed, so the focused card's text stays readable.
  const wheelSize = clamp(viewportWidth * 1.2, 900, 2000)
  const radius = wheelSize / 2

  // Responsive wheel size from the sticky viewport width.
  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const update = () => setViewportWidth(viewport.clientWidth || 1200)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(viewport)
    return () => ro.disconnect()
  }, [])

  // Orbit mode is desktop-only; phones + reduced motion get the static card.
  useEffect(() => {
    const update = () =>
      setStaticMode(prefersReducedMotion() || window.innerWidth < 720)
    update()
    window.addEventListener('resize', update, { passive: true })
    return () => window.removeEventListener('resize', update)
  }, [])

  // Build the card layout (position / depth) for a given wheel rotation,
  // driven by the ‹ › buttons only — no scroll scrub.
  useEffect(() => {
    if (staticMode) return
    const wheel = wheelRef.current
    if (!wheel) return

    let previousActive = -1
    const context = gsap.context(() => {
      const cards = Array.from(wheel.querySelectorAll<HTMLElement>('.oiw-item'))
      if (cards.length === 0) return

      const topAnchor = -Math.PI / 2
      const focusArc = Math.PI * FOCUS_SPREAD

      const applyState = (rotation: number) => {
        rotRef.current = rotation
        // Card i sits on the top anchor when rotation ≡ π/2 − i·(2π/N) (mod 2π),
        // so the card currently at the top is round((π/2 − rotation) / step).
        const step = (Math.PI * 2) / cards.length
        const target =
          ((Math.round((Math.PI / 2 - rotation) / step) % cards.length) + cards.length) %
          cards.length

        cards.forEach((card, index) => {
          const base = (index / cards.length) * Math.PI * 2 - Math.PI
          const theta = base + rotation
          const x = Math.cos(theta) * radius
          const y = Math.sin(theta) * radius

          const distanceToFocus = shortestAngleDistance(theta, topAnchor)
          const focusIntensity = clamp(distanceToFocus / focusArc, 0, 1)
          const darkIntensity = clamp(focusIntensity * DARKNESS_STRENGTH, 0, 1)
          const saturationIntensity = clamp(focusIntensity * SATURATION_STRENGTH, 0, 1)

          const currentBlur = darkIntensity * BLUR
          const peakBrightness = clamp(100 + BRIGHTNESS_BOOST, 100, 220)
          const currentBrightness = DIM + (1 - darkIntensity) * (peakBrightness - DIM)
          const currentSaturation =
            MIN_SATURATION + (1 - saturationIntensity) * (100 - MIN_SATURATION)
          const currentScale = 1 - darkIntensity * SCALE_EFFECT
          const drift = clamp(x / radius, -1, 1)
          const tilt = drift * 8
          const depth = clamp((1 - focusIntensity) * 100, 0, 100)

          gsap.set(card, {
            x,
            y,
            xPercent: -50,
            yPercent: -50,
            z: depth,
            rotate: tilt,
            scale: currentScale,
            opacity: 1,
            filter: `blur(${currentBlur}px) brightness(${currentBrightness}%) saturate(${currentSaturation}%)`,
            zIndex: Math.round(depth),
          })
        })

        if (target !== previousActive) {
          previousActive = target
          setActiveIndex(target)
        }
      }

      applyRef.current = applyState
      applyState(rotRef.current)
    }, wheel)

    return () => {
      context.revert()
      applyRef.current = () => {}
      rotTweenRef.current?.kill()
      rotTweenRef.current = null
    }
  }, [radius, staticMode])

  /**
   * Advance the wheel by exactly ONE card step (dir = ±1). One step is 1/10
   * of a turn, so the wrap-around 10 → 1 is a short step, never a whole spin.
   * Rapid clicks chain onto the in-flight tween (power3.out).
   */
  const step = useCallback(
    (dir: 1 | -1) => {
      const now = performance.now()
      if (now - lastStepAt.current < STEP_COOLDOWN) return
      lastStepAt.current = now
      if (staticMode) {
        setActiveIndex((i) => (i + dir + TOTAL) % TOTAL)
        return
      }
      rotTweenRef.current?.kill()
      // A positive rotation recedes the cards, so "next" (advance the index)
      // rotates NEGATIVE to bring the following card up to the top anchor.
      const targetRot = rotRef.current - dir * ((Math.PI * 2) / TOTAL)
      rotTweenRef.current = gsap.to(rotRef, {
        current: targetRot,
        duration: STEP_SECONDS,
        ease: 'power3.out',
        overwrite: true,
        onUpdate: () => applyRef.current(rotRef.current),
      })
    },
    [staticMode],
  )

  return (
    <section
      ref={sectionRef}
      className={staticMode ? 'oiw oiw-static' : 'oiw'}
      aria-label="Survey charts — use the arrows to step through all ten findings"
    >
      <div ref={viewportRef} className="oiw-viewport">
        <div
          ref={wheelRef}
          className="oiw-wheel"
          style={
            staticMode
              ? undefined
              : {
                  width: wheelSize,
                  height: wheelSize,
                  bottom: `-${wheelSize * CROP_RATIO}px`,
                }
          }
        >
          <div className="oiw-3d">
            {QUESTIONS.map((q, i) => (
              <figure
                key={q.id}
                className={`oiw-item${staticMode ? (i === activeIndex ? ' oiw-active' : ' oiw-hidden') : ''}`}
              >
                <ChartCard questionIndex={i} />
              </figure>
            ))}
          </div>
        </div>

        <div className="oiw-caption" style={staticMode ? { bottom: '14px' } : undefined}>
          <button
            type="button"
            className="oiw-nav"
            onClick={() => step(-1)}
            aria-label="Previous chart"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="oiw-label" aria-live="polite">
            <span className="oiw-idx">
              {String(activeIndex + 1).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}
            </span>
            <span className="oiw-title-txt">{SHORT[activeIndex]}</span>
          </div>
          <button
            type="button"
            className="oiw-nav"
            onClick={() => step(1)}
            aria-label="Next chart"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
