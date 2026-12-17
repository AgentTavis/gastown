import { Phone } from 'lucide-react'
import { useRef } from 'react'
import { NC_COUNTIES, NC_OUTLINE, OAK_RIDGE, SERVICE_LABEL, SERVICE_PATH, SERVICE_R, VA_COUNTIES, VA_LABEL, VA_OUTLINE } from '../data/ncMap'
import { SITE } from '../data/site'
import { MOTION_OK, REDUCED, ScrollTrigger, gsap, splitRise, useGSAP } from '../lib/gsap'
import { Button, SectionLabel } from './ui'

// Map is zoomed to central North Carolina and southern Virginia so the service radius reads clearly
const VIEW = { x: 158, y: 118, w: 660, h: 460 }
const VIEWBOX = `${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`
const ORX = +(((OAK_RIDGE[0] - VIEW.x) / VIEW.w) * 100).toFixed(2)
const ORY = +(((OAK_RIDGE[1] - VIEW.y) / VIEW.h) * 100).toFixed(2)
// clip-path circle() % radius is relative to sqrt(w^2 + h^2) / sqrt(2)
const REVEAL_R = +((SERVICE_R / (Math.hypot(VIEW.w, VIEW.h) / Math.SQRT2)) * 100).toFixed(2)
const GLOW_W = +(((SERVICE_R * 2.8) / VIEW.w) * 100).toFixed(1)
const RING_W = +(((SERVICE_R * 2) / VIEW.w) * 100).toFixed(1)
// Each state as one compound path: drawn once, never animated
const NC_PATHS = NC_COUNTIES.map((c) => c.d).join('')
const VA_PATHS = VA_COUNTIES.map((c) => c.d).join('')

export function ServiceArea() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const lit = q('[data-lit]')
      const glow = q('[data-glow]')
      const ring = q('[data-ring]')
      const service = q('[data-service]')

      const mm = gsap.matchMedia()

      // Plays on its own once the section is in view. Time-based: no pinning, no scrubbing.
      mm.add(MOTION_OK, () => {
        q('[data-split]').forEach((el) => splitRise(el))
        const D = 3.2
        const tl = gsap.timeline({ paused: true })
        // The lit map is revealed by a circle growing from Oak Ridge out to the real service area (about a 1.5 hour drive)
        tl.fromTo(lit, { clipPath: `circle(0% at ${ORX}% ${ORY}%)` }, { clipPath: `circle(${REVEAL_R}% at ${ORX}% ${ORY}%)`, duration: D, ease: 'power1.out' }, 0)
        tl.fromTo(glow, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0.9 }, { xPercent: -50, yPercent: -50, scale: 1, opacity: 0, duration: D, ease: 'power2.out' }, 0)
        tl.fromTo(ring, { xPercent: -50, yPercent: -50, scale: 0, opacity: 1 }, { xPercent: -50, yPercent: -50, scale: 1, opacity: 0, duration: D * 0.85, ease: 'power2.out' }, 0)
        tl.fromTo(service, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power1.out' }, D - 0.7)

        ScrollTrigger.create({ trigger: root.current, start: 'top 60%', once: true, onEnter: () => tl.play() })
      })

      mm.add(REDUCED, () => {
        gsap.set(lit, { clipPath: `circle(${REVEAL_R}% at ${ORX}% ${ORY}%)` })
        gsap.set([ring, glow], { opacity: 0 })
        gsap.set(service, { opacity: 1 })
      })
    },
    { scope: root },
  )

  return (
    <section
      id="service-area"
      ref={root}
      aria-labelledby="service-area-title"
      className="grain grain-light on-dark relative overflow-hidden bg-asphalt py-16 text-paper md:py-20"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] items-center gap-10 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index="04" dark>
            Service area
          </SectionLabel>
          <h2 id="service-area-title" data-split className="display mt-4 max-w-[14ch] text-[clamp(1.9rem,3.4vw,3.2rem)] md:mt-5">
            Within about 1.5 hours <span className="text-sign">of Oak Ridge.</span>
          </h2>
          <p className="mt-5 text-lg leading-snug text-paper/75">And expanding into Virginia.</p>
          <p className="mt-8 text-paper/70">Not sure you're in range? Give us a call.</p>
          <Button href={SITE.phone.href} variant="sign" className="mt-3">
            <Phone className="size-4" aria-hidden />
            <span className="num">Call {SITE.phone.display}</span>
          </Button>
        </div>

        <figure className="lg:col-span-7">
          {/*
            Layered so the animation never repaints the 233 county shapes:
            dark base map, a lit copy revealed by an expanding clip circle, a glow and ring
            that only scale (GPU), and a static top layer with outlines and labels.
          */}
          <div
            role="img"
            aria-label="Map of central North Carolina and southern Virginia. A yellow glow spreads from Oak Ridge in Guilford County out to the area within about a 1.5 hour drive. Virginia is marked as expanding."
            className="relative mx-auto aspect-[660/460] w-full max-w-[calc(min(62svh,560px)*660/460)] overflow-hidden rounded-[6px]"
          >
            <svg viewBox={VIEWBOX} className="absolute inset-0 h-full w-full" aria-hidden>
              <path d={VA_PATHS} fill="#1E1E1B" stroke="#151513" strokeWidth={0.7} strokeLinejoin="round" />
              <path d={NC_PATHS} fill="#2A2A26" stroke="#151513" strokeWidth={0.9} strokeLinejoin="round" />
            </svg>
            <div data-lit className="absolute inset-0 will-change-[clip-path]" style={{ clipPath: `circle(0% at ${ORX}% ${ORY}%)` }} aria-hidden>
              <svg viewBox={VIEWBOX} className="h-full w-full">
                <path d={VA_PATHS} fill="#FEF206" fillOpacity={0.62} stroke="#151513" strokeWidth={0.7} strokeLinejoin="round" />
                <path d={NC_PATHS} fill="#FEF206" stroke="#151513" strokeWidth={0.9} strokeLinejoin="round" />
              </svg>
            </div>
            <div
              data-glow
              aria-hidden
              className="pointer-events-none absolute aspect-square rounded-full will-change-transform"
              style={{
                left: `${ORX}%`,
                top: `${ORY}%`,
                width: `${GLOW_W}%`,
                transform: 'translate(-50%, -50%) scale(0)',
                background: 'radial-gradient(circle, rgb(254 242 6 / 0.55) 0%, rgb(254 242 6 / 0.18) 45%, rgb(254 242 6 / 0) 70%)',
              }}
            />
            <div
              data-ring
              aria-hidden
              className="pointer-events-none absolute aspect-square rounded-full border-[3px] border-[#FFFBC2] will-change-transform"
              style={{ left: `${ORX}%`, top: `${ORY}%`, width: `${RING_W}%`, transform: 'translate(-50%, -50%) scale(0)' }}
            />
            <svg viewBox={VIEWBOX} className="absolute inset-0 h-full w-full" aria-hidden>
              {/* Virginia: where the family is expanding next */}
              <path d={VA_OUTLINE} fill="none" stroke="#FEF206" strokeOpacity={0.6} strokeWidth={1.4} strokeDasharray="7 6" strokeLinejoin="round" />
              <path d={NC_OUTLINE} fill="none" stroke="#FEF206" strokeOpacity={0.55} strokeWidth={1.4} strokeLinejoin="round" />
              {/* Service area: roughly a 1.5 hour drive from Oak Ridge (approximate, see build-nc-map.mjs) */}
              <g data-service style={{ opacity: 0 }}>
                <path d={SERVICE_PATH} fill="none" stroke="#FFFBC2" strokeWidth={2} strokeDasharray="5 5" />
                <g transform={`translate(${SERVICE_LABEL[0]} ${SERVICE_LABEL[1]})`} textAnchor="middle" style={{ fontStretch: '75%' }}>
                  <rect x={-98} y={-15} width={196} height={26} rx={3} fill="#0D0D0B" />
                  <text y={3} fill="#FEF206" fontSize={13} fontWeight={750} letterSpacing="0.12em">
                    ABOUT 1.5 HRS FROM OAK RIDGE
                  </text>
                </g>
              </g>
              <g transform={`translate(${VA_LABEL[0]} ${VA_LABEL[1]})`} textAnchor="middle" style={{ fontStretch: '75%' }}>
                <rect x={-74} y={-26} width={148} height={58} rx={4} fill="#0D0D0B" />
                <text y={0} fill="#F4F1E8" fontSize={20} fontWeight={800} letterSpacing="0.14em">
                  VIRGINIA
                </text>
                <text y={22} fill="#FEF206" fontSize={13} fontWeight={700} letterSpacing="0.16em">
                  EXPANDING
                </text>
              </g>
              <g transform={`translate(${OAK_RIDGE[0]} ${OAK_RIDGE[1]})`}>
                <circle r={9} className="pulse-ring fill-none stroke-flame" strokeWidth={2.5} />
                <circle r={8} fill="#F1070F" stroke="#0D0D0B" strokeWidth={3} />
                <g transform="translate(16 26)">
                  <rect x={0} y={-17} width={112} height={28} rx={3} fill="#0D0D0B" />
                  <text x={10} y={2} fill="#FEF206" fontSize={15} fontWeight={750} letterSpacing="0.12em" style={{ fontStretch: '75%' }}>
                    OAK RIDGE
                  </text>
                </g>
              </g>
            </svg>
          </div>
        </figure>
      </div>
    </section>
  )
}
