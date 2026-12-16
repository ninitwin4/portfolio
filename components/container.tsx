import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

const WIDTHS = {
  // Case studies, the resume page and the blog: one comfortable column.
  reading: 'max-w-3xl',
  // The homepage: a wider stage (~1150px) for side-by-side layouts. Long
  // paragraphs inside it should still cap their own line length.
  wide: 'max-w-6xl',
}

/**
 * The page's content column. Lives here rather than in the root layout so
 * full-bleed sections (the hero) can opt out of it.
 */
export function Container({
  children,
  className,
  width = 'reading',
}: {
  children: ReactNode
  className?: string
  width?: keyof typeof WIDTHS
}) {
  return (
    <div
      className={cn('mx-auto w-full px-5 sm:px-8', WIDTHS[width], className)}
    >
      {children}
    </div>
  )
}
