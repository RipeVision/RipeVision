import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReveal } from '../hooks/useReveal'
import { CameraIcon, ScanGridIcon, GasIcon, FlagIcon } from '../components/icons'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    Icon: CameraIcon,
    tag: '01 / Capture',
    h: 'The camera captures the bunch',
    p: 'An ESP32-CAM takes an image of the banana bunch inside the inspection area.',
  },
  {
    Icon: ScanGridIcon,
    tag: '02 / Assess visible ripeness',
    h: 'The model estimates what it sees',
    p: (
      <>
        Computer vision estimates whether the bananas appear{' '}
        <span className="hl">unripe, semi-ripe, ripe</span> or{' '}
        <span className="hl">overripe</span>, and may surface variation within a bunch.
      </>
    ),
  },
  {
    Icon: GasIcon,
    tag: '03 / Add an ethylene signal',
    h: 'The sensor adds context',
    p: 'A gas sensor measures ethylene presence as one more box-level indicator. It is context, not proof of ripeness.',
  },
  {
    Icon: FlagIcon,
    tag: '04 / Flag for review',
    h: 'A box can be flagged, not decided',
    p: 'Configured conditions can flag a box for staff review or intervention. Trained staff keep the final decision.',
  },
]

/**
 * "Two sensing layers" choreography (mechanics after the reference video,
 * our own type/colour/content): a pinned 100vh stage holds the heading panel
 * (right) and the four step cards (left) in one flex track. Scrolling drives
 * the track rightward — the cards travel left→right and settle as a clear
 * centred row of four, while the heading slides right and fades out in the
 * last quarter, so the animation ends on the four cards with no heading.
 * Static, stacked layout under reduced motion / on phones.
 */
export function HowRipeVisionWorks() {
  const ref = useReveal<HTMLElement>()
  const sceneRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scene = sceneRef.current
    const stage = stageRef.current
    const track = trackRef.current
    if (!scene || !stage || !track) return

    const panel = track.querySelector<HTMLElement>('.hiw-panel')
    const cards = track.querySelector<HTMLElement>('.hiw-cards')
    if (!panel || !cards) return

    let st: ScrollTrigger | null = null
    let ro: ResizeObserver | null = null

    const reduced =
      typeof matchMedia !== 'undefined' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches

    const build = () => {
      st?.kill()
      st = null

      // Static fallback: no horizontal travel, stack everything.
      if (reduced || window.innerWidth < 640) {
        scene.classList.add('hiw-static')
        gsap.set(track, { clearProps: 'all' })
        gsap.set(panel, { clearProps: 'all' })
        return
      }

      scene.classList.remove('hiw-static')

      // Reset to the natural layout, then measure the two key positions.
      gsap.set(track, { x: 0 })
      gsap.set(panel, { opacity: 1 })
      const stageLeft = stage.getBoundingClientRect().left
      const vw = window.innerWidth
      const panelLeft0 = panel.getBoundingClientRect().left - stageLeft
      const cardsLeft0 = cards.getBoundingClientRect().left - stageLeft
      const panelW = panel.offsetWidth
      const cardsW = cards.offsetWidth

      // Start: panel (heading) centred.  End: the four cards centred.
      const x0 = (vw - panelW) / 2 - panelLeft0
      const xF = (vw - cardsW) / 2 - cardsLeft0

      // The card row settles early (at 72% of the travel) and then HOLDS, so the
      // "stopped, four cards clearly in a row" state persists before the pin
      // releases and the next section scrolls up over it. The heading slides
      // right with the track and fades out over the last stretch.
      const SETTLE = 0.72
      const paint = (p: number) => {
        const pc = p < SETTLE ? p / SETTLE : 1
        gsap.set(track, { x: x0 + (xF - x0) * pc })
        const o = Math.max(0, Math.min(1, 1 - (pc - 0.7) / 0.3))
        gsap.set(panel, { opacity: o })
      }
      paint(0)

      st = ScrollTrigger.create({
        trigger: scene,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        onUpdate: (self) => paint(self.progress),
      })
    }

    build()
    ro = new ResizeObserver(build)
    ro.observe(scene)

    return () => {
      st?.kill()
      ro?.disconnect()
      gsap.set(track, { clearProps: 'all' })
      gsap.set(panel, { clearProps: 'all' })
    }
  }, [])

  return (
    <section className="section hiw" id="howitworks" ref={ref}>
      <div className="hiw-scene" ref={sceneRef}>
        <div className="hiw-stage" ref={stageRef}>
          <div className="hiw-track" ref={trackRef}>
            {/* DOM order: cards first, panel second → panel sits on the right. */}
            <div className="hiw-cards">
              {STEPS.map(({ Icon, tag, h, p }) => (
                <article className="hiw-card" key={tag}>
                  <span className="hiw-ic" aria-hidden="true">
                    <Icon size={44} />
                  </span>
                  <span className="hiw-tag">{tag}</span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </article>
              ))}
            </div>

            <div className="hiw-panel">
              <p className="eyebrow">How RipeVision works</p>
              <h2 className="display">Two sensing layers. One clearer signal.</h2>
              <p className="lede">
                The inspection module brings visual ripeness analysis and ethylene monitoring into
                one workflow &mdash; designed to support quality teams, not to replace them.
              </p>
              <span className="hiw-hint" aria-hidden="true">Scroll to explore &rarr;</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hiw-note">
        <p className="proto-note rv">
          RipeVision is a project concept / working prototype. What is described here is proposed
          behaviour, not a validated commercial system.
        </p>
      </div>
    </section>
  )
}
