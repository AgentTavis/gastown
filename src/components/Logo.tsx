import { FLAME, INK, LOGO_VIEWBOX } from '../data/logoPaths'

type Props = {
  ink?: string
  flame?: string
  className?: string
  flicker?: boolean
  title?: string
}

// Vector trace of the supplied Gastown logo. Ink and flame are separate layers
// so the mark can sit on yellow (black ink) or on asphalt (yellow ink).
export function Logo({ ink = '#000', flame = '#F1070F', className, flicker = false, title = 'Gastown' }: Props) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <g fill={ink}>
        {INK.map(([d, [x, y]], i) => (
          <path key={i} d={d} transform={`translate(${x},${y})`} />
        ))}
      </g>
      <g fill={flame}>
        {/* translate lives on the <g> so the CSS flicker transform can't override it */}
        {FLAME.map(([d, [x, y]], i) => (
          <g key={i} transform={`translate(${x},${y})`}>
            <path d={d} className={flicker && i < 2 ? 'flame-flicker' : undefined} />
          </g>
        ))}
      </g>
    </svg>
  )
}
