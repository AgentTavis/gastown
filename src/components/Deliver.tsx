import { motion } from 'motion/react'
import { Fuel, HardHat, Plus, type LucideIcon } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { MOTION_OK, gsap, splitRise, useGSAP } from '../lib/gsap'
import { Reveal, RevealItem, SectionLabel } from './ui'

const spring = { type: 'spring', stiffness: 320, damping: 20, mass: 0.8 } as const

const OTHER_INDUSTRIES = ['Grading', 'Farms', 'Concrete', 'Landscaping', 'Home heating oil']

function Card({
  icon: Icon,
  kicker,
  title,
  tone,
  children,
}: {
  icon: LucideIcon
  kicker: string
  title: string
  tone: 'sign' | 'white' | 'ink'
  children: ReactNode
}) {
  const tones = {
    sign: 'grain bg-sign text-ink shadow-[0_2px_0_#000]',
    white: 'bg-white/75 text-ink ring-1 ring-ink/10',
    ink: 'on-dark bg-ink text-paper',
  }[tone]
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={spring}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[6px] p-5 transition-shadow duration-300 hover:shadow-[0_24px_50px_-25px_rgb(0_0_0/0.5)] md:p-6 ${tones}`}
    >
      {tone === 'sign' && (
        <Icon
          aria-hidden
          strokeWidth={1.1}
          className="pointer-events-none absolute -right-8 -bottom-8 size-[180px] text-ink/[0.07] transition-transform duration-700 ease-[var(--ease-spring)] group-hover:-rotate-6"
        />
      )}
      <div className="relative z-10 flex items-center gap-3">
        <motion.span
          className={`grid size-11 shrink-0 place-items-center rounded-full ${tone === 'ink' ? 'bg-sign text-ink' : 'bg-ink text-sign'}`}
          whileHover={{ rotate: -8, scale: 1.08 }}
          transition={spring}
        >
          <Icon className="size-5" strokeWidth={1.9} aria-hidden />
        </motion.span>
        <p className={`label ${tone === 'ink' ? 'text-sign' : 'text-ink/70'}`}>{kicker}</p>
      </div>
      <h3
        className={`relative z-10 mt-4 leading-[0.95] font-[850] italic uppercase [font-stretch:115%] ${
          tone === 'sign' ? 'text-[clamp(2rem,3.6vw,3.6rem)]' : 'text-[clamp(1.5rem,2.1vw,2.1rem)]'
        }`}
      >
        {title}
      </h3>
      <span className="accent-bar relative z-10 mt-3" aria-hidden />
      <div className="relative z-10 mt-3">{children}</div>
    </motion.article>
  )
}

export function Deliver() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        root.current!.querySelectorAll('[data-split]').forEach((el) => splitRise(el))
      })
    },
    { scope: root },
  )

  return (
    <section id="deliver" ref={root} className="grain relative bg-paper py-14 text-ink md:py-16" style={{ ['--grain-opacity' as string]: 0.05 }}>
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-8">
        <SectionLabel index="03">Who we serve</SectionLabel>
        <h2 data-split className="display mt-4 text-[clamp(1.8rem,3vw,2.8rem)]">
          Fuel for gas stations, and any business that runs on it.
        </h2>

        {/* Gas stations lead: first, yellow, and the widest column */}
        <Reveal className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr]">
          <RevealItem className="md:col-span-2 lg:col-span-1">
            <Card icon={Fuel} kicker="The heart of our business" title="Gas stations" tone="sign">
              <p className="text-[1.05rem] leading-snug text-ink/85">Wholesale gas and diesel, delivered straight to your tanks.</p>
            </Card>
          </RevealItem>
          <RevealItem>
            <Card icon={HardHat} kicker="On-road and off-road" title="Construction companies" tone="white">
              <p className="leading-snug text-graphite">Gas and diesel for your crews and equipment.</p>
            </Card>
          </RevealItem>
          <RevealItem>
            <Card icon={Plus} kicker="And many more" title="Other businesses" tone="ink">
              <p className="leading-snug text-paper/75">If it runs on fuel, we can deliver it.</p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Industries we serve">
                {OTHER_INDUSTRIES.map((x) => (
                  <li key={x} className="label rounded-full border border-paper/20 px-2.5 py-1 text-[0.7rem] text-paper/85">
                    {x}
                  </li>
                ))}
                <li className="label rounded-full bg-sign px-2.5 py-1 text-[0.7rem] text-ink">+ more</li>
              </ul>
            </Card>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  )
}
