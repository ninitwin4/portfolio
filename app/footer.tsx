'use client'
import { Magnetic } from '@/components/ui/magnetic'
import { ThemeSwitch } from '@/components/theme-switch'
import type { ReactNode } from 'react'
import { FOOTER_SOCIAL_LINKS } from './data'

function FooterLink({ children, href }: { children: ReactNode; href: string }) {
  const isEmail = href.startsWith('mailto:')

  return (
    <Magnetic springOptions={{ bounce: 0 }} intensity={0.3}>
      <a
        href={href}
        target={isEmail ? undefined : '_blank'}
        rel={isEmail ? undefined : 'noopener noreferrer'}
        className="group relative inline-flex shrink-0 items-center gap-[1px] rounded-full border border-border bg-surface px-2.5 py-1 text-sm text-foreground transition-colors duration-200 hover:border-accent/40 hover:text-accent"
      >
        {children}
      </a>
    </Magnetic>
  )
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border px-0 py-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {FOOTER_SOCIAL_LINKS.map((link) => (
            <FooterLink key={link.label} href={link.href}>
              {link.label}
            </FooterLink>
          ))}
        </div>
        <div className="text-xs text-muted">
          <ThemeSwitch />
        </div>
      </div>
    </footer>
  )
}
