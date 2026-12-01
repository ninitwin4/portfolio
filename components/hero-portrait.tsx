'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'

// Pill-shaped portrait that sits inside the hero name, between "Ni Ni" and
// "Tin Win". Sized in em so it scales with the headline. Once the first name
// has faded in it opens like a curtain: a thin line in the middle that parts
// out to both ends. The pill keeps its full width the whole time, so the name
// around it never shifts. It stretches a little wider on hover.
// The photo is a ~1.64:1 crop (head to necklace) that matches the OPEN pill,
// so the whole head and neck show; HOVER widens only slightly, trimming a
// little headroom but never the head.
const OPEN = '1.2em'
const HOVER = '1.3em'

// inset(top right bottom left): 50% from both sides leaves a centre line.
const CURTAIN_CLOSED = 'inset(0% 50% 0% 50% round 999px)'
const CURTAIN_OPEN = 'inset(0% 0% 0% 0% round 999px)'

const spring = { type: 'spring', stiffness: 140, damping: 20 } as const

export function HeroPortrait({ delay = 0 }: { delay?: number }) {
  const prefersReducedMotion = useReducedMotion() ?? false

  return (
    <motion.span
      aria-hidden="true"
      className="relative inline-block h-[0.74em] shrink-0 overflow-hidden rounded-full border border-border bg-surface align-middle"
      initial={{
        width: OPEN,
        clipPath: prefersReducedMotion ? CURTAIN_OPEN : CURTAIN_CLOSED,
      }}
      animate={{ width: OPEN, clipPath: CURTAIN_OPEN }}
      whileHover={prefersReducedMotion ? undefined : { width: HOVER }}
      transition={{
        width: spring,
        clipPath: { duration: 1, ease: [0.65, 0, 0.35, 1], delay },
      }}
    >
      <Image
        src="/hero/headshot.jpg"
        alt=""
        fill
        priority
        sizes="(min-width: 640px) 120px, 64px"
        className="object-cover"
        style={{ objectPosition: '49% 40%' }}
      />
    </motion.span>
  )
}
