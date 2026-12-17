import { ArrowUpRight, Clock, Mail, MapPin, Moon, Phone } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { EMAIL_CONFIRMED, MAPS_EMBED, MAPS_LINK, SITE } from '../data/site'
import { MOTION_OK, gsap, splitRise, useGSAP } from '../lib/gsap'
import { Button, SectionLabel, Tbd } from './ui'

function Row({ icon, k, children }: { icon: ReactNode; k: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 border-t border-ink/15 py-5">
      <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-ink text-sign">{icon}</span>
      <div>
        <p className="label text-graphite">{k}</p>
        <div className="mt-1.5 text-[1.08rem] leading-snug font-[600]">{children}</div>
      </div>
    </div>
  )
}

// Contact closes the page. The header phone button is the call-to-action on the way down.
export function Contact() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        root.current!.querySelectorAll('[data-split]').forEach((el) => splitRise(el))
      })
    },
    { scope: root },
  )
  const { street, city, region, zip } = SITE.address

  return (
    <section id="contact" ref={root} className="grain relative bg-sign py-24 text-ink md:py-32">
      <div className="relative z-10 mx-auto grid max-w-[1320px] gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionLabel index="05">Contact</SectionLabel>
          <h2 data-split className="display mt-6 text-[clamp(2.2rem,4vw,3.8rem)]">
            Get in contact with us.
          </h2>
          <p className="mt-5 text-lg text-ink/80">Call the office or send us an email. We'd like to hear from you.</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={SITE.phone.href} variant="ink" className="text-base">
              <Phone className="size-4" aria-hidden />
              <span className="num">{SITE.phone.display}</span>
            </Button>
            <Button href={SITE.afterHours.href} variant="ghost-dark" className="text-base" aria-label={`After-hours line, ${SITE.afterHours.display}`}>
              <Moon className="size-4" aria-hidden />
              <span>
                After hours <span className="num">{SITE.afterHours.display}</span>
              </span>
            </Button>
            {EMAIL_CONFIRMED && (
              <Button href={`mailto:${EMAIL_CONFIRMED}`} variant="ghost-dark">
                <Mail className="size-4" aria-hidden /> Email us
              </Button>
            )}
          </div>

          <div className="mt-10">
            <Row icon={<Mail className="size-[18px]" aria-hidden />} k="Email">
              {EMAIL_CONFIRMED ? (
                <a href={`mailto:${EMAIL_CONFIRMED}`} className="underline underline-offset-4">
                  {EMAIL_CONFIRMED}
                </a>
              ) : (
                <Tbd>email addresses, @gastownnc.com to be confirmed</Tbd>
              )}
            </Row>
            <Row icon={<Clock className="size-[18px]" aria-hidden />} k="Office hours">
              <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-[auto_1fr]">
                {SITE.hours.map((h) => (
                  <div key={h.days} className="contents">
                    <dt>{h.days}</dt>
                    <dd className="num mb-2 text-ink/75 sm:mb-0">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-sm font-normal text-ink/75">
                After hours, call{' '}
                <a href={SITE.afterHours.href} className="num font-[700] text-ink underline underline-offset-4">
                  {SITE.afterHours.display}
                </a>
              </p>
            </Row>
            <Row icon={<MapPin className="size-[18px]" aria-hidden />} k="Office">
              <address className="not-italic">
                {street}, {city}, {region} <span className="num">{zip}</span>
              </address>
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="label mt-1 inline-flex min-h-11 items-center gap-1.5 text-ink underline underline-offset-4"
              >
                Get directions <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </Row>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[8px] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)] ring-2 ring-ink">
            <iframe
              title={`Map to Gastown, ${street}, ${city}, ${region}`}
              src={MAPS_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[320px] w-full grayscale-[0.9] contrast-[1.05] lg:h-[520px]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
