import { Phone } from 'lucide-react'
import { useRef } from 'react'
import { SITE, asset } from '../data/site'
import { MOTION_OK, gsap, splitRise, useGSAP } from '../lib/gsap'
import { Logo } from './Logo'
import { Button } from './ui'

const MARQUEE = [
  'Gas stations',
  'Construction companies',
  'Grading',
  'Farms',
  'Concrete',
  'Landscaping',
  'Home heating oil',
  'Next-day delivery',
  `Family-owned since ${SITE.founded}`,
]

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
        tl.from('[data-hero-chip]', { y: 16, autoAlpha: 0, duration: 0.8, stagger: 0.1 })
          .from('[data-hero-logo]', { y: 40, autoAlpha: 0, scale: 0.96, duration: 1.2 }, 0.1)
          .from('[data-hero-fade]', { y: 20, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.75)
          .from('[data-hero-truck]', { y: 50, autoAlpha: 0, duration: 1.2 }, 0.7)
        splitRise(root.current!.querySelector('h1')!, { delay: 0.35, scroll: false })

        // The truck photo settles into place on its own once it appears (time-based, not scroll-scrubbed)
        gsap.fromTo(
          '[data-hero-img]',
          { scale: 1.08 },
          {
            scale: 1,
            duration: 2.4,
            ease: 'power2.out',
            scrollTrigger: { trigger: '[data-hero-truck]', start: 'top 85%', once: true },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <section id="top" ref={root} className="grain grain-light on-dark relative overflow-hidden bg-ink pt-24 text-paper md:pt-32">
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="flex flex-wrap gap-2">
          <span data-hero-chip className="label rounded-full border border-paper/25 px-3 py-1.5 text-paper/85">
            Oak Ridge, North Carolina
          </span>
          <span data-hero-chip className="label rounded-full bg-sign px-3 py-1.5 text-ink">
            Four generations in fuel
          </span>
        </div>

        <div className="mt-8 grid items-center gap-x-14 gap-y-10 lg:mt-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div data-hero-logo>
              <Logo ink="#FEF206" flicker className="h-auto w-full max-w-[660px]" title="Gastown" />
            </div>
          </div>

          <div className="lg:col-span-6">
            <h1 className="display text-[clamp(2.4rem,4.4vw,4.3rem)]">
              <span className="block">Same family.</span>
              <span className="block">Same name.</span>
              <span className="block text-sign">Since {SITE.founded}.</span>
            </h1>
            <div data-hero-fade className="mt-10 flex flex-wrap gap-3">
              <Button href={SITE.phone.href} variant="sign">
                <Phone className="size-4" aria-hidden />
                <span className="num">Call {SITE.phone.display}</span>
              </Button>
              <Button href="#contact" variant="ghost-light">
                Get in contact with us
              </Button>
            </div>
            <p data-hero-fade className="mt-4 text-sm text-paper/70">
              After hours:{' '}
              <a href={SITE.afterHours.href} className="num font-[700] text-sign underline-offset-4 hover:underline">
                {SITE.afterHours.display}
              </a>
            </p>
          </div>
        </div>

        {/* Black Freightliner and tanker. Source is 1500px wide, so it is never upscaled past that. */}
        <figure data-hero-truck className="mt-14 md:mt-20">
          <div className="overflow-hidden rounded-[6px] bg-asphalt-2 ring-1 ring-paper/15">
            <img
              data-hero-img
              src={asset('images/hero-freightliner-1500.webp')}
              srcSet={`${asset('images/hero-freightliner-750.webp')} 750w, ${asset('images/hero-freightliner-1000.webp')} 1000w, ${asset('images/hero-freightliner-1500.webp')} 1500w`}
              sizes="(min-width: 1320px) 1256px, calc(100vw - 2.5rem)"
              width={1500}
              height={844}
              fetchPriority="high"
              alt="A black Gastown tractor pulling a silver fuel tanker trailer, parked on a gravel lot under a clear blue sky."
              className="aspect-[16/9] w-full object-cover object-[50%_56%] will-change-transform md:aspect-[5/2]"
            />
          </div>
          <figcaption className="label mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-steel [&>span]:whitespace-nowrap">
            <span className="text-sign">One of our {SITE.trucks} trucks</span>
            <span aria-hidden className="hidden h-px w-8 bg-steel/50 sm:block" />
            <span>Next-day delivery</span>
          </figcaption>
        </figure>
      </div>

      <div className="relative z-10 mt-12 overflow-hidden border-y border-sign/15 py-4 md:mt-16" aria-hidden>
        <div className="marquee-track flex w-max">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {MARQUEE.map((s) => (
                <span key={s} className="label flex items-center gap-6 pr-6 text-[0.95rem] text-paper/85">
                  {s}
                  <svg viewBox="0 0 10 14" className="h-3 w-auto fill-flame" aria-hidden>
                    <path d="M5 0C6 3 9 5 9 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z" />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
