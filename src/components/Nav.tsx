import { AnimatePresence, motion } from 'motion/react'
import { Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV, SITE } from '../data/site'
import { Logo } from './Logo'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section currently in view
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Hero is black now, so the bar always uses its dark styling; only the backdrop and small logo change on scroll.
  const dark = true
  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        solid ? 'on-dark bg-ink/90 shadow-[0_1px_0_rgb(254_242_6/0.15)] backdrop-blur-md' : 'on-dark bg-ink'
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-6 px-5 md:h-[72px] md:px-8">
        <a href="#top" className="flex min-h-11 items-center" aria-label="Gastown, back to top">
          <motion.span
            initial={false}
            animate={{ opacity: solid ? 1 : 0, y: solid ? 0 : -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="block"
          >
            <Logo ink="#FEF206" className="h-8 w-auto md:h-9" title="Gastown" />
          </motion.span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={active === n.id ? 'true' : undefined}
                className={`label relative flex min-h-11 items-center px-3 transition-colors duration-200 ${
                  dark ? 'text-paper/75 hover:text-sign aria-[current]:text-sign' : 'text-ink/70 hover:text-ink aria-[current]:text-ink'
                }`}
              >
                {n.label}
                {active === n.id && (
                  <motion.span layoutId="nav-underline" className={`absolute inset-x-3 bottom-2 h-[2px] ${dark ? 'bg-sign' : 'bg-flame'}`} />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={SITE.afterHours.href}
            className="num hidden min-h-11 flex-col items-end justify-center px-2 leading-tight text-paper/80 transition-colors hover:text-sign xl:flex"
          >
            <span className="label text-[0.62rem] text-steel">After hours</span>
            <span className="text-sm font-[700]">{SITE.afterHours.display}</span>
          </a>
          <a
            href={SITE.phone.href}
            className={`num inline-flex min-h-11 items-center gap-2 rounded-[4px] px-3 text-sm font-[750] tracking-wide transition-colors duration-200 [font-stretch:88%] sm:px-4 ${
              dark ? 'bg-sign text-ink hover:bg-sign-deep' : 'bg-ink text-sign hover:bg-asphalt-3'
            }`}
          >
            <Phone className="size-4" aria-hidden />
            {SITE.phone.display}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`grid size-11 place-items-center rounded-[4px] lg:hidden ${dark ? 'text-sign' : 'text-ink'}`}
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-sign/15 bg-ink/95 backdrop-blur-md lg:hidden"
          >
            <ul className="px-5 pt-2 pb-6">
              {NAV.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.06 }}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === n.id ? 'true' : undefined}
                    className="display flex min-h-14 items-center border-b border-paper/10 text-2xl text-paper aria-[current]:text-sign"
                  >
                    {n.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-5">
                <a href={SITE.phone.href} className="num flex min-h-12 items-center justify-center gap-2 rounded-[4px] bg-sign text-base font-[750] text-ink">
                  <Phone className="size-4" aria-hidden /> Call {SITE.phone.display}
                </a>
                <a
                  href={SITE.afterHours.href}
                  className="num mt-3 flex min-h-12 items-center justify-center gap-2 rounded-[4px] border-2 border-sign/70 text-base font-[750] text-sign"
                >
                  After hours {SITE.afterHours.display}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
