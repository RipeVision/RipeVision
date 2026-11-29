import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const VID_1080 = 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/409763c0-95f4-49d3-a601-dc564d55072b.mp4'
const VID_720 = 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/b3718419-7a0a-478d-bfb0-0ff8bef7f3f7.mp4'
const POSTER = 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/2307e4bf-be39-42b4-b579-e168aeccabf0.jpg'

const A = 2.4 // clip scrub (viewports)
const C = 0.9 // cloud-veil / content rise (viewports)
// The strip + letters start travelling once the clip has scrubbed 65%, so by the
// moment the truck settles the headline is already arriving with it.
const STRIP_START = 0.65

export default function Hero() {
  const trackRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const lettersRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current!
    const scene = sceneRef.current!
    const video = videoRef.current!
    const letters = lettersRef.current!

    let vh = window.innerHeight
    let vw = window.innerWidth
    let totalPx = 0
    let duration = 4.04
    let seeking = false
    let curT = 0
    let lettersW = 0
    let tween: ReturnType<typeof gsap.to> | null = null

    // The settled band is static (full-width 2-column, revealed on `.settled`), so
    // B is a short fixed travel: just enough room for the giant letters to slide
    // past behind the truck and for the veil to rise into the content.
    const B = 0.5

    const isPortrait = () => vw < 768 || vw <= vh

    // Map a fraction (0–100) of the *footage frame* height to a viewport pixel,
    // through the exact object-fit:cover geometry the browser uses on wide screens
    // (scale = max(vw/1920, vh/1080), centred). Any viewport wider than 16:9
    // vertically crops the frame, so a raw "N% of the viewport" would land the
    // opaque .band too high and clip the crane/truck wheels. Tracking the frame's
    // own ground line keeps the band (and the letters, which share --edge-px)
    // sitting on the footage at every aspect ratio. At 1440×960 (height-driven,
    // no vertical crop) this reduces to the original N% of viewport.
    const frameToVp = (fPct: number) => {
      const scale = Math.max(vw / 1920, vh / 1080)
      const renderH = 1080 * scale
      const offsetY = (vh - renderH) / 2 // ≤ 0: top crop when the frame overflows
      return offsetY + (fPct / 100) * renderH
    }

    const sizeVideo = () => {
      if (isPortrait()) {
        const w = vw * 1.55
        const h = w * (1080 / 1920)
        const top = vh * 0.36 - 0.448 * h
        video.style.width = w + 'px'
        video.style.height = h + 'px'
        video.style.left = (vw / 2 - 0.4 * w) + 'px'
        video.style.top = top + 'px'
        video.style.objectFit = 'fill'
        // Phone: keep the whole clip visible on white until it settles. --edge-px is
        // driven per-frame in apply() (0px → band transparent, 36vh → black text box
        // revealed once the clip is done). --clip-bottom anchors the caption + letters
        // to the bottom of the clip so they sit in the white space below it.
        scene.style.setProperty('--edge-px', '0px')
        scene.style.setProperty('--clip-bottom', top + h + 'px')
      } else {
        video.style.width = '100%'
        video.style.height = '100%'
        video.style.left = '0'
        video.style.top = '0'
        video.style.objectFit = 'cover'
        scene.style.setProperty('--edge-px', frameToVp(82.9) + 'px')
      }
    }

    const measure = () => {
      vw = window.innerWidth
      vh = window.innerHeight
      lettersW = letters.offsetWidth
      totalPx = (A + B) * vh
      track.style.height = (1 + A + B + C) * vh + 'px'
      sizeVideo()
    }

    const setVideo = (q: number) => {
      const target = Math.max(0, Math.min(q * (duration - 1 / 48), duration - 1 / 48))
      if (Math.abs(target - curT) < 0.02) return
      curT = target
      if (!seeking) {
        seeking = true
        video.currentTime = curT
      }
    }
    video.addEventListener('seeked', () => {
      seeking = false
    })

    const setStrip = (r: number) => {
      // Only the giant letters slide past behind the truck. The settled band is a
      // static full-width 2-column layout (headline left, "built by" team right),
      // revealed by the .settled class — no horizontal strip slide.
      const txLetters = vw - r * (lettersW + vw)
      letters.style.transform = `translateX(${txLetters}px)`
    }

    // The footage's own black ground-band sits at 82.9% of the frame until ~3.1s,
    // then the camera pull-back raises it to 44.8% by ~3.75s. The opaque .band
    // (where the strip lives) must track THAT edge, not a fixed line, or it will
    // paint over the white zone where the arriving truck + load action live.
    const edgeAt = (q: number) => {
      const dur = duration || 4.04
      const t = q * dur
      const t0 = 3.1 // hold at 82.9% until 3.1s
      const t1 = 3.75 // rise to 44.8% by 3.75s
      if (t <= t0) return 82.9
      if (t >= t1) return 44.8
      const f = (t - t0) / (t1 - t0)
      return 82.9 + (44.8 - 82.9) * f
    }

    const apply = (p: number) => {
      // p: 0..1 over totalPx. The clip only advances during the first A·vh.
      const scrolled = p * totalPx
      const q = Math.max(0, Math.min(1, scrolled / (A * vh)))
      // Strip + letters start at STRIP_START·A, finish at A+B (same totalPx).
      const r = Math.max(0, Math.min(1, (scrolled - STRIP_START * A * vh) / ((1 - STRIP_START) * A * vh + B * vh)))
      setVideo(q)
      // Wide screens: track the footage's ground line. Phones: keep the whole clip on
      // white (band transparent) and only reveal the black box once the clip settles.
      scene.style.setProperty('--edge-px', isPortrait() ? (q >= 0.94 ? '36vh' : '0px') : frameToVp(edgeAt(q)) + 'px')
      if (q >= 0.94) scene.classList.add('settled')
      else scene.classList.remove('settled')
      // The plain-language caption is only needed while the clip is starting; once it
      // is clearly running, fade it so it never competes with the strip text.
      scene.classList.toggle('cap-hidden', q >= 0.22)
      // Wide: horizontal letter + strip slide. Phones: no slide — the strip is a
      // static column revealed by the band fade-in when the clip settles.
      if (!isPortrait()) setStrip(r)
    }

    const setup = () => {
      tween?.kill()
      tween = null
      measure()
      duration = video.duration && isFinite(video.duration) ? video.duration : 4.04
      const state = { p: 0 }
      tween = gsap.to(state, {
        p: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: '+=' + totalPx,
          scrub: 0.2,
        },
        onUpdate: () => apply(state.p),
      })
      apply(0)
    }

    setup()
    video.addEventListener('loadedmetadata', () => {
      duration = video.duration && isFinite(video.duration) ? video.duration : 4.04
    })

    let resizeT: number
    const onResize = () => {
      window.clearTimeout(resizeT)
      resizeT = window.setTimeout(() => {
        setup()
        ScrollTrigger.refresh()
      }, 120)
    }
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('orientationchange', onResize)

    // Recorder (?rec=1): 11s Web Animation, deterministic __recTime.
    if (/[?&]rec=1/.test(location.search)) {
      const recEl = document.createElement('div')
      recEl.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none;z-index:-1;'
      document.body.appendChild(recEl)
      const recAnim = recEl.animate(
        [
          { opacity: 0, offset: 0 },
          { opacity: 0, offset: 0.04 },
          { opacity: 1, offset: 0.96 },
          { opacity: 1, offset: 1 },
        ],
        { duration: 11000, easing: 'cubic-bezier(.4,.05,.55,.95)', fill: 'both' },
      )
      recAnim.pause()
      ;(window as unknown as Record<string, unknown>).__recTime = (t: number) => {
        t = Math.max(0, Math.min(11000, t || 0))
        recAnim.currentTime = t
        const p = parseFloat(getComputedStyle(recEl).opacity) || 0
        const y = p * totalPx
        window.scrollTo(0, y)
        const q = Math.max(0, Math.min(1, y / (A * vh)))
        return q * (duration - 1 / 48)
      }
    }

    return () => {
      tween?.kill()
      tween = null
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
    }
  }, [])

  return (
    <div className="track" id="top" ref={trackRef}>
      <div className="scene" ref={sceneRef}>
        <video
          ref={videoRef}
          className="hero-video"
          muted
          playsInline
          preload="auto"
          poster={POSTER}
        >
          <source src={VID_1080} type="video/mp4" />
          <source src={VID_720} type="video/mp4" />
        </video>

        {/* Product-defining caption: visible on open; fades out (cap-hidden)
            once the clip is running. One strong line, one short sentence, one link. */}
        <div className="hero-caption">
          <p className="cap-eyebrow">RipeVision &middot; concept &amp; working prototype</p>
          <p className="cap-title">
            See ripeness
            <br />
            where the eye misses it.
          </p>
          <p className="cap-line">
            RipeVision pairs camera-based ripeness analysis with an ethylene signal to flag
            banana boxes for staff review, before they move on through the chain.
          </p>
          <button
            className="hero-contact"
            type="button"
            onClick={() => {
              const el = document.getElementById('nextstep')
              if (!el) return
              // Match the pill nav's jump exactly: clear the fixed SectionNav
              // (its live height + 12px) so the section's eyebrow + headline
              // land just below it, same as the nav's Contact button.
              const nav = document.querySelector('.secnav')
              const navH = nav ? nav.offsetHeight : 83
              const top = el.getBoundingClientRect().top + window.scrollY - navH - 12
              window.scrollTo({
                top,
                behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
              })
            }}
          >
            Contact us
          </button>
        </div>

        <div className="letters" ref={lettersRef} aria-hidden="true">
          RIPEVISION
        </div>

        <div className="band">
          {/* Rising blue particles — come up as the clip settles, then the text sweeps in */}
          <div className="band-particles" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} style={{ ['--i' as string]: String(i) }} />
            ))}
          </div>

          <div className="strip">
            {/* Settled headline — Template3D strip look: big Anton caps, cobalt accent word */}
            <div className="band-bridge">
              <h2 className="band-title">
                Catch the boxes
                <br />
                before they
                <br />
                <span className="cobalt">spoil.</span>
              </h2>
              <p className="bridge-sub">
                An AI-driven ripeness detector &mdash; our mission is to make fruit ripening
                predictable, so the waste stops.
              </p>
            </div>

            {/* The builders — who made RipeVision, replacing the loss stats */}
            <div className="band-team">
              <p className="band-team-label">Built by</p>
              <div className="band-team-list">
                <div className="band-member">
                  <b>Pranjal</b>
                  <span>Website &amp; detection model</span>
                </div>
                <div className="band-member">
                  <b>Rishi</b>
                  <span>Analytics page in the app</span>
                </div>
                <div className="band-member">
                  <b>Anirudh</b>
                  <span>Interviews, photos &amp; import/export fieldwork</span>
                </div>
                <div className="band-member">
                  <b>Eshan</b>
                  <span>Prototype hardware &amp; ethylene sensing</span>
                </div>
                <div className="band-member">
                  <b>Swar</b>
                  <span>Research on the problem</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
