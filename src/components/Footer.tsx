import { NAV, SITE } from '../data/site'
import { Logo } from './Logo'

const PHONES = [
  { label: 'Office', ...SITE.phone, primary: true },
  { label: 'After hours', ...SITE.afterHours, primary: false },
  { label: 'Fax', ...SITE.fax, primary: false },
]

export function Footer() {
  const { street, city, region, zip } = SITE.address
  return (
    <footer className="grain grain-light on-dark relative bg-ink pt-20 pb-10 text-paper">
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo ink="#FEF206" className="h-auto w-full max-w-[260px]" />
            <p className="measure mt-6 leading-relaxed text-paper/65">
              Family-owned fuel delivery from Oak Ridge, NC. Since {SITE.founded}.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="label text-sign">Find us</p>
            <address className="mt-4 leading-relaxed not-italic text-paper/80">
              {street}
              <br />
              {city}, {region} <span className="num">{zip}</span>
            </address>
            {/* One pattern for all three lines: same label, then the office number leads and the other two sit back */}
            <dl className="mt-5 grid gap-3">
              {PHONES.map((n) => (
                <div key={n.label}>
                  <dt className="label text-paper/55">{n.label}</dt>
                  <dd>
                    <a
                      href={n.href}
                      aria-label={`${n.label}, ${n.display}`}
                      className={`num inline-flex min-h-11 items-center hover:underline ${
                        n.primary ? 'text-[1.5rem] font-[750] text-sign' : 'text-base font-[600] text-paper/70 hover:text-paper'
                      }`}
                    >
                      {n.display}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="md:col-span-2">
            <p className="label text-sign">Hours</p>
            <dl className="mt-4 space-y-2 text-paper/80">
              {SITE.hours.map((h) => (
                <div key={h.days}>
                  <dt className="text-sm text-paper/55">{h.days}</dt>
                  <dd className="num">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <p className="label text-sign">Explore</p>
            <ul className="mt-3">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="flex min-h-11 items-center text-paper/75 transition-colors hover:text-sign">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <span className="stripes mt-16 text-sign/80" aria-hidden />
        <div className="mt-6 flex flex-col justify-between gap-3 text-sm text-paper/50 md:flex-row">
          <p>
            © {new Date().getFullYear()} Gastown. Family-owned in Oak Ridge, North Carolina.
          </p>
          <p>
            Website by{' '}
            <a href="https://champos.ai" target="_blank" rel="noopener noreferrer" className="text-paper/80 underline underline-offset-4 hover:text-sign">
              ChampOS
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
