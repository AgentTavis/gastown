import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

export const REDUCED = '(prefers-reduced-motion: reduce)'
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

// Masked line-rise for headlines. Returns nothing when reduced motion is on.
export function splitRise(el: Element, opts: { delay?: number; scroll?: boolean } = {}) {
  return SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    autoSplit: true,
    onSplit(self) {
      return gsap.from(self.lines, {
        yPercent: 110,
        duration: 1.05,
        ease: 'expo.out',
        stagger: 0.1,
        delay: opts.delay ?? 0,
        scrollTrigger: opts.scroll === false ? undefined : { trigger: el, start: 'top 85%', once: true },
      })
    },
  })
}

export { gsap, ScrollTrigger, SplitText, useGSAP }
