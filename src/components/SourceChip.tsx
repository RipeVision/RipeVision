import { useId } from 'react'

/**
 * A small "Source" chip that expands on hover/keyboard-focus to reveal the
 * source URL — the user's "source (?)" affordance. If no href is given it
 * reads "Source · to be attached" (placeholder state; the real URLs are
 * still being supplied). Never hover-only: focus-visible + touch both reveal.
 *
 * @param label  short name shown before expand, e.g. "30–50% loss"
 * @param href   the source URL; omit for the pending/placeholder state
 * @param note   optional trailing descriptor (shown expanded)
 */
export function SourceChip({
  label,
  href,
  note,
}: {
  label: string
  href?: string
  note?: string
}) {
  const pending = !href
  const id = useId()

  const expanded = note ?? (pending ? 'Source to be attached' : href)

  return (
    <a
      className={'source-chip' + (pending ? ' source-chip--pending' : '')}
      href={href ?? undefined}
      target={href ? '_blank' : undefined}
      rel={href ? 'noreferrer' : undefined}
      aria-label={
        pending ? `Source for ${label}: to be attached` : `Open source for ${label}`
      }
      tabIndex={0}
      role={pending ? 'note' : 'link'}
    >
      <span className="src-dot" aria-hidden="true" />
      <span className="src-close">Source</span>
      <span className="src-open" aria-hidden="true" id={id}>
        {expanded}
      </span>
    </a>
  )
}

export default SourceChip
