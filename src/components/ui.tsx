import { Camera } from 'lucide-react'
import { motion, type Variants } from 'motion/react'
import type { ReactNode } from 'react'

// Marked placeholder for details that still need to come from the owner.
export function Tbd({ children }: { children: ReactNode }) {
  return <span className="tbd" data-placeholder="true">{children}</span>
}

// Designed frame for a photo the family still needs to supply.
export function PhotoToCome({ label, className = '', dark = false }: { label: string; className?: string; dark?: boolean }) {
  return (
    <div
      data-photo-placeholder
      className={`relative grid place-items-center overflow-hidden rounded-[6px] ${
        dark ? 'hatch-dark ring-1 ring-paper/15' : 'hatch ring-1 ring-ink/15'
      } ${className}`}
    >
      <div className="flex flex-col items-center gap-3 px-6 py-8 text-center">
        <span className={`grid size-12 place-items-center rounded-full ${dark ? 'bg-sign text-ink' : 'bg-ink text-sign'}`}>
          <Camera className="size-5" aria-hidden />
        </span>
        <span className={`label ${dark ? 'text-steel' : 'text-graphite'}`}>Photo to come</span>
        <span className={`text-sm ${dark ? 'text-paper/80' : 'text-ink/70'}`}>
          <Tbd>{label}</Tbd>
        </span>
      </div>
    </div>
  )
}

export function SectionLabel({ index, children, dark = false }: { index: string; children: ReactNode; dark?: boolean }) {
  return (
    <p className={`label flex items-center gap-3 ${dark ? 'text-sign' : 'text-ink'}`}>
      <span className="num">{index}</span>
      <span aria-hidden className={`h-px w-10 ${dark ? 'bg-sign/60' : 'bg-ink/40'}`} />
      <span>{children}</span>
    </p>
  )
}

const ease = [0.22, 1, 0.36, 1] as const

export const revealParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
export const revealChild: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

export function Reveal({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'ul' | 'ol' }) {
  const M = as === 'ul' ? motion.ul : as === 'ol' ? motion.ol : motion.div
  return (
    <M className={className} variants={revealParent} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      {children}
    </M>
  )
}

export function RevealItem({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'li' }) {
  const M = as === 'li' ? motion.li : motion.div
  return (
    <M className={className} variants={revealChild}>
      {children}
    </M>
  )
}

const spring = { type: 'spring', stiffness: 420, damping: 22, mass: 0.7 } as const

type BtnProps = {
  href: string
  children: ReactNode
  variant?: 'ink' | 'sign' | 'ghost-dark' | 'ghost-light'
  className?: string
  external?: boolean
  'aria-label'?: string
}

export function Button({ href, children, variant = 'ink', className = '', external, ...rest }: BtnProps) {
  const styles = {
    ink: 'bg-ink text-sign hover:bg-asphalt-3',
    sign: 'bg-sign text-ink hover:bg-sign-deep',
    'ghost-dark': 'border-2 border-ink text-ink hover:bg-ink hover:text-sign',
    'ghost-light': 'border-2 border-sign/80 text-sign hover:bg-sign hover:text-ink',
  }[variant]
  return (
    <motion.a
      href={href}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={spring}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[4px] px-6 py-3 text-[0.95rem] font-[750] tracking-[0.06em] uppercase transition-colors duration-200 [font-stretch:88%] ${styles} ${className}`}
      {...rest}
    >
      {children}
    </motion.a>
  )
}
