/**
 * Ripeness spectrum band — a full-bleed "breath" moment: the product's
 * identity (unripe → overripe, forest → amber) as a gradient with the four
 * stage labels. No text reveal (no .rv content); a plain color band.
 */
export function Spectrum() {
  return (
    <section id="spectrum" aria-label="Ripeness spectrum">
      <div
        className="spectrum-band"
        role="img"
        aria-label="A gradient band from deep green (unripe) through sage (ripe) to amber (overripe)"
      >
        <span className="sp-label sp-dark">Unripe</span>
        <span className="sp-label sp-light">Semi-ripe</span>
        <span className="sp-label sp-light">Ripe</span>
        <span className="sp-label sp-light">Overripe</span>
        <span className="sp-sub">The stages RipeVision is designed to distinguish</span>
      </div>
    </section>
  )
}
