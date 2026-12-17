import { CalendarCheck, HeartHandshake, Truck } from 'lucide-react'
import { useRef } from 'react'
import { SITE, asset } from '../data/site'
import { MOTION_OK, gsap, splitRise, useGSAP } from '../lib/gsap'
import { Reveal, RevealItem, SectionLabel } from './ui'

// Sits between the family story and who we serve, so it reads as a direct result of being family-run.
const POINTS = [
  { icon: CalendarCheck, title: 'Next-day delivery', body: 'You call us today, you get fuel tomorrow.' },
  { icon: HeartHandshake, title: 'Family-owned service', body: "Personal attention you won't get from the bigger guys." },
  { icon: Truck, title: `${SITE.trucks} trucks`, body: 'Ready to roll out of Oak Ridge.' },
]

const FLEET = [
  { file: 'fleet-kenworth', alt: 'A white Gastown Kenworth fuel truck with a silver tank, side view, parked beside a metal building.' },
  { file: 'fleet-red-barn', alt: 'A black Gastown tractor and a white Gastown tractor with tanker trailers, parked beside a red barn.' },
  { file: 'fleet-cab-door', alt: 'Close-up of a black Gastown cab door with the logo and US DOT number, a tanker trailer and another truck behind it.' },
]

export function Service() {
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
    <section id="service" ref={root} className="grain relative bg-sign py-14 text-ink md:py-20">
      <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionLabel index="02">Our service</SectionLabel>
          <h2 data-split className="display mt-5 text-[clamp(2.4rem,5vw,4.6rem)]">
            The best service in the business.
          </h2>
          <p className="mt-5 max-w-[44ch] text-lg leading-snug text-ink/80 md:text-xl">
            We're family-owned, and we built this company on service. Big distributors can't match it.
          </p>
        </div>

        <Reveal as="ul" className="lg:col-span-5">
          {POINTS.map((p) => (
            <RevealItem as="li" key={p.title} className="group flex items-start gap-4 border-t-2 border-ink py-5 last:border-b-2">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-sign transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110">
                <p.icon className="size-6" strokeWidth={1.8} aria-hidden />
              </span>
              <div>
                <p className="text-[1.35rem] leading-tight font-[850] italic uppercase [font-stretch:112%]">{p.title}</p>
                <p className="mt-1 text-ink/75">{p.body}</p>
              </div>
            </RevealItem>
          ))}
        </Reveal>

        {/* Real fleet photos in 3:2 crops exported at 800 and 1200, never upscaled */}
        <Reveal as="ul" className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:col-span-12">
          {FLEET.map((f, i) => (
            <RevealItem as="li" key={f.file} className={`group overflow-hidden rounded-[6px] ring-2 ring-ink ${i === 0 ? 'col-span-2 md:col-span-1' : ''}`}>
              <img
                src={asset(`images/${f.file}-1200.webp`)}
                srcSet={`${asset(`images/${f.file}-800.webp`)} 800w, ${asset(`images/${f.file}-1200.webp`)} 1200w`}
                sizes={i === 0 ? '(min-width: 1320px) 410px, (min-width: 768px) 31vw, calc(100vw - 2.5rem)' : '(min-width: 1320px) 410px, (min-width: 768px) 31vw, 50vw'}
                width={1200}
                height={800}
                loading="lazy"
                alt={f.alt}
                className="aspect-[3/2] h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-spring)] group-hover:scale-[1.04]"
              />
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
