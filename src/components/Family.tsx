import { motion } from 'motion/react'
import { useRef } from 'react'
import { SITE, asset } from '../data/site'
import { MOTION_OK, gsap, splitRise, useGSAP } from '../lib/gsap'
import { PhotoToCome, SectionLabel } from './ui'

type Portrait = { file: string; widths: number[]; alt: string }
type Gen = { gen: string; when: string; name: string; line: string; photo: string; portrait?: Portrait }

// Family photos, cropped to the card's 4:3 frame and exported at sharp sizes, never upscaled
function PortraitFrame({ p }: { p: Portrait }) {
  const largest = p.widths[p.widths.length - 1]
  return (
    <div className="aspect-[4/3] overflow-hidden rounded-[6px] bg-asphalt-2 ring-1 ring-paper/15">
      <img
        src={asset(`images/${p.file}-${largest}.webp`)}
        srcSet={p.widths.map((w) => `${asset(`images/${p.file}-${w}.webp`)} ${w}w`).join(', ')}
        sizes="(min-width: 1024px) 300px, (min-width: 640px) calc(50vw - 3rem), calc(100vw - 2.5rem)"
        width={4}
        height={3}
        loading="lazy"
        alt={p.alt}
        className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
      />
    </div>
  )
}

const GENS: Gen[] = [
  {
    gen: '1st',
    when: SITE.oilServiceEra,
    name: 'Woodrow',
    line: 'Started Oakridge Oil Service, hauling oil and delivering home heating oil.',
    photo: 'portrait of Woodrow',
    portrait: { file: 'woodrow', widths: [600, 1000, 1534], alt: 'Woodrow, in a studio portrait wearing glasses, a dark suit and a patterned tie.' },
  },
  {
    gen: '2nd',
    when: String(SITE.founded),
    name: 'Big Phil',
    line: 'Founded Gastown.',
    photo: 'portrait of Big Phil',
    portrait: { file: 'big-phil', widths: [600, 1000, 1300], alt: 'Big Phil behind the Gastown counter in a Gastown Inc. cap, reading the newspaper.' },
  },
  {
    gen: '3rd',
    when: 'Today',
    name: 'Little Phil',
    line: 'Scaled Gastown to what it is today.',
    photo: 'portrait of Little Phil',
    portrait: { file: 'little-phil', widths: [543], alt: 'Little Phil smiling in a white Gastown polo shirt.' },
  },
  {
    gen: '4th',
    when: 'Next',
    name: 'Trey and Luke',
    line: 'Born and raised in the business, with a lifetime of experience and a passion for carrying it forward.',
    photo: 'Trey and Luke together',
    portrait: { file: 'trey-luke', widths: [600, 1000, 1400], alt: 'Trey and Luke in Gastown shirts and caps, standing beside the cab of a Gastown truck.' },
  },
]

export function Family() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        root.current!.querySelectorAll('[data-split]').forEach((el) => splitRise(el))

        // Fuel line fills through the generations on its own once they appear (time-based, not scroll-scrubbed)
        gsap.fromTo(
          '[data-fuel-line]',
          { scaleX: 0 },
          { scaleX: 1, duration: 1.8, ease: 'power2.inOut', scrollTrigger: { trigger: '[data-gens]', start: 'top 80%', once: true } },
        )
        gsap.utils.toArray<HTMLElement>('[data-gen]').forEach((g, i) => {
          gsap.from(g, { autoAlpha: 0, y: 40, duration: 0.9, delay: i * 0.1, ease: 'expo.out', scrollTrigger: { trigger: '[data-gens]', start: 'top 80%', once: true } })
        })

        // The old print develops into color on its own once it appears (time-based, not scroll-scrubbed)
        gsap.fromTo(
          '[data-print-img]',
          { scale: 1.08, filter: 'grayscale(0.85) sepia(0.35) contrast(1.05)' },
          {
            scale: 1,
            filter: 'grayscale(0) sepia(0) contrast(1)',
            duration: 2.4,
            ease: 'power2.out',
            scrollTrigger: { trigger: '[data-print]', start: 'top 85%', once: true },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <section id="family" ref={root} className="grain grain-light on-dark relative bg-asphalt py-16 text-paper md:py-20">
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="01" dark>
              Our family
            </SectionLabel>
            <h2 data-split className="display mt-4 text-[clamp(1.9rem,3vw,2.9rem)]">
              Four generations in fuel. <span className="text-sign">Still family.</span>
            </h2>
          </div>
          {/* Told the way the family tells it: plainspoken, front-porch storytelling */}
          <p className="text-[1.15rem] leading-relaxed text-paper/80 italic lg:col-span-5">
            It all started with Woodrow, hauling oil around these parts back in the {SITE.oilServiceEra}. Big Phil opened Gastown in{' '}
            {SITE.founded}. Little Phil grew it into what it is today. Now Trey and Luke are learning the business,{' '}
            <span className="text-sign not-italic font-[700]">and they'll carry it forward.</span>
          </p>
        </div>

        <ol data-gens className="relative mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          <span aria-hidden className="absolute top-[7px] right-0 left-0 hidden h-[3px] rounded-full bg-asphalt-3 lg:block" />
          <span
            aria-hidden
            data-fuel-line
            className="absolute top-[7px] right-0 left-0 hidden h-[3px] origin-left rounded-full bg-gradient-to-r from-sign via-sign to-flame lg:block"
          />
          {GENS.map((g) => (
            <li key={g.gen} data-gen className="relative">
              <span aria-hidden className="relative z-10 hidden size-[17px] rounded-full bg-sign ring-4 ring-asphalt lg:block" />
              <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 320, damping: 20 }} className="group lg:mt-6">
                {g.portrait ? <PortraitFrame p={g.portrait} /> : <PhotoToCome dark label={g.photo} className="aspect-[4/3]" />}
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <span className="label num text-sign">{g.when}</span>
                  <span className="label text-steel">{g.gen} generation</span>
                </div>
                <span className="accent-bar mt-3" aria-hidden />
                <h3 className="mt-3 text-[1.4rem] leading-tight font-[800] italic [font-stretch:112%]">{g.name}</h3>
                <p className="mt-1.5 leading-snug text-paper/70">{g.line}</p>
              </motion.div>
            </li>
          ))}
        </ol>

        {/* The 1990s print lives here now: its aged look suits the story better than the hero */}
        <figure data-print className="mt-12">
          <div className="overflow-hidden rounded-[6px] bg-asphalt-2 ring-1 ring-paper/15">
            <img
              data-print-img
              src={asset('images/gastown-station-clean-1400.webp')}
              srcSet={`${asset('images/gastown-station-clean-900.webp')} 900w, ${asset('images/gastown-station-clean-1400.webp')} 1400w, ${asset('images/gastown-station-clean-1945.webp')} 1945w`}
              sizes="(min-width: 1320px) 1256px, (min-width: 768px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
              width={1945}
              height={915}
              loading="lazy"
              alt="Gastown in the 1990s: a brown-roofed store with a red sedan out front, two fuel pumps marked Unleaded, and an ice machine by the door."
              className="aspect-[16/9] w-full object-cover object-[50%_60%] lg:aspect-[2/1]"
            />
          </div>
          <figcaption className="label mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-steel [&>span]:whitespace-nowrap">
            <span className="text-sign">Gastown in the 1990s</span>
            <span aria-hidden className="hidden h-px w-8 bg-steel/50 sm:block" />
            <span>From the family album</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
