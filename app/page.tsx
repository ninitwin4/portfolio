'use client'

import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { Spotlight } from '@/components/ui/spotlight'
import { Magnetic } from '@/components/ui/magnetic'
import { TextEffect } from '@/components/ui/text-effect'
import Link from 'next/link'
import { AnimatedBackground } from '@/components/ui/animated-background'
import { ContactForm } from '@/components/contact-form'
import { HeroPortrait } from '@/components/hero-portrait'
import { ThemeSwitch } from '@/components/theme-switch'
import { ProjectCard } from '@/components/project-card'
import { Container } from '@/components/container'
import { getSectionReveal, sectionRevealTransition } from '@/lib/motion'
import {
  ABOUT,
  BLOG_ENABLED,
  CONTACT,
  BLOG_POSTS,
  HERO,
  HERO_LINKS,
  PROJECTS,
  TIMELINE,
} from './data'

const SECTION_VIEWPORT = { once: true, margin: '-10% 0px' as const }

// The hero portrait sits between these two halves of HERO.name.
const HERO_FIRST_NAME = 'Ni Ni'
const HERO_LAST_NAME = 'Tin Win'

// Phones get a bigger name (20vw): each line is only ~3.7em wide, so it
// still fits with room for the portrait's hover stretch. From sm up the
// original size applies.
const heroTitleClass =
  'hero-display hero-gradient-text text-[clamp(2.75rem,20vw,5rem)] sm:text-[clamp(2.75rem,9vw,6rem)] font-bold leading-[1.05] tracking-[-0.03em] text-balance'

// Each section opens with a big heading in the hero name's display face and
// gradient. w-fit keeps the gradient spanning the words, not the full row.
// The spacing sits on a wrapper because .hero-gradient-text sets its own
// negative bottom margin (the descender fix) and would cancel mb-8.
const sectionHeadingClass =
  'hero-display hero-gradient-text w-fit text-4xl font-bold tracking-[-0.02em] text-balance sm:text-5xl'

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className={sectionHeadingClass}>{children}</h2>
    </div>
  )
}

const pillLinkClass =
  'group relative inline-flex shrink-0 items-center gap-[1px] rounded-full border border-border bg-surface px-3 py-1 text-base text-foreground transition-colors duration-200 hover:border-accent/40 hover:text-accent'

// Projects shown before "View projects". The rest stay in the HTML (for
// search, Cmd+F and print) and are only hidden until expanded.
const VISIBLE_PROJECTS = 3
// Remembers the expanded list for the tab, so "Back to projects" from a
// project further down returns to an open list.
const PROJECTS_EXPANDED_KEY = 'projects-expanded'

function MagneticLink({
  children,
  href,
}: {
  children: ReactNode
  href: string
}) {
  const isEmail = href.startsWith('mailto:')
  const isInternal = href.startsWith('/')

  return (
    <Magnetic springOptions={{ bounce: 0 }} intensity={0.3}>
      <a
        href={href}
        target={isEmail || isInternal ? undefined : '_blank'}
        rel={isEmail || isInternal ? undefined : 'noopener noreferrer'}
        className={pillLinkClass}
      >
        {children}
        {!isEmail && !isInternal && (
          <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-3 w-3"
            aria-hidden="true"
          >
            <path
              d="M3.64645 11.3536C3.45118 11.1583 3.45118 10.8417 3.64645 10.6465L10.2929 4L6 4C5.72386 4 5.5 3.77614 5.5 3.5C5.5 3.22386 5.72386 3 6 3L11.5 3C11.6326 3 11.7598 3.05268 11.8536 3.14645C11.9473 3.24022 12 3.36739 12 3.5L12 9.00001C12 9.27615 11.7761 9.50001 11.5 9.50001C11.2239 9.50001 11 9.27615 11 9.00001V4.70711L4.35355 11.3536C4.15829 11.5488 3.84171 11.5488 3.64645 11.3536Z"
              fill="currentColor"
              fillRule="evenodd"
              clipRule="evenodd"
            />
          </svg>
        )}
      </a>
    </Magnetic>
  )
}

export default function Home() {
  const prefersReducedMotion = useReducedMotion() ?? false
  const sectionReveal = getSectionReveal(prefersReducedMotion)
  const [showAllProjects, setShowAllProjects] = useState(false)
  // Set only by a click, so restoring state on load never steals focus.
  const moveFocus = useRef<'revealed' | 'toggle' | null>(null)
  const firstRevealedRef = useRef<HTMLDivElement>(null)
  const projectsToggleRef = useRef<HTMLButtonElement>(null)
  const projectsRef = useRef<HTMLElement>(null)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(PROJECTS_EXPANDED_KEY) === '1') {
        setShowAllProjects(true)
      }
    } catch {}
  }, [])

  useEffect(() => {
    try {
      sessionStorage.setItem(PROJECTS_EXPANDED_KEY, showAllProjects ? '1' : '0')
    } catch {}
    if (moveFocus.current === 'revealed') {
      firstRevealedRef.current
        ?.querySelector<HTMLElement>('a')
        ?.focus({ preventScroll: true })
    } else if (moveFocus.current === 'toggle') {
      projectsToggleRef.current?.focus({ preventScroll: true })
    }
    moveFocus.current = null
  }, [showAllProjects])

  function expandProjects() {
    moveFocus.current = 'revealed'
    setShowAllProjects(true)
  }

  function collapseProjects() {
    moveFocus.current = 'toggle'
    setShowAllProjects(false)
    // The rows above the viewport just disappeared; bring the list back up.
    projectsRef.current?.scrollIntoView({
      block: 'start',
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <motion.main initial={false}>
      {/* Full-bleed, one full screen tall, content anchored low.
          Deliberately NOT wrapped in the scroll-reveal: this fills the whole
          first screen, so gating its opacity on a JS animation means a blank
          page if that animation never runs. TextEffect handles the entrance. */}
      <section
        id="hero"
        className="relative flex min-h-svh flex-col justify-center py-24"
      >
        {/* Theme picker up front, so visitors can switch before scrolling.
            The footer has the same control. */}
        <Container
          width="wide"
          className="absolute inset-x-0 top-6 flex justify-end"
        >
          <ThemeSwitch />
        </Container>

        <Container width="wide">
          {/* Name split around the portrait, always on two lines at every
              width: "Ni Ni (photo)" / "Tin Win". */}
          <h1
            aria-label={HERO.name}
            className={`${heroTitleClass} flex flex-wrap items-center gap-x-[0.22em]`}
          >
            <TextEffect as="span" preset="fade" per="char" delay={0.2}>
              {HERO_FIRST_NAME}
            </TextEffect>
            <HeroPortrait delay={0.45} />
            {/* Zero-height, full-width flex item: forces the line break. */}
            <span aria-hidden="true" className="basis-full" />
            <TextEffect as="span" preset="fade" per="char" delay={0.6}>
              {HERO_LAST_NAME}
            </TextEffect>
          </h1>

          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
            {/* One gradient across the whole line; each word starts pale and
                fills in turn (CSS only, see .hero-fill-word). */}
            <p className="hero-display hero-gradient-text text-4xl leading-[1.1] font-bold tracking-[-0.02em] text-balance sm:text-5xl">
              {HERO.taglineLines.map((line, lineIndex) => {
                // Word index runs on across lines so the fill keeps going.
                const offset = HERO.taglineLines
                  .slice(0, lineIndex)
                  .reduce((count, prev) => count + prev.split(' ').length, 0)
                return (
                  <span key={line} className="block">
                    {line.split(' ').map((word, i) => (
                      <span
                        key={i}
                        className="hero-fill-word"
                        style={{ '--i': offset + i } as CSSProperties}
                      >
                        {word}{' '}
                      </span>
                    ))}
                  </span>
                )
              })}
            </p>
            {/* Geist Mono named directly: the font-mono utility's theme
                variable doesn't resolve, so it falls back to the sans face. */}
            <dl className="space-y-1 [font-family:var(--font-geist-mono),ui-monospace,monospace] text-sm leading-loose sm:text-base">
              {HERO.facts.map((fact) => (
                <div key={fact.label} className="flex gap-4">
                  <dt className="w-12 shrink-0 text-accent-violet">
                    {fact.label}
                  </dt>
                  {/* Wrap only between " / " items, never inside one
                      (e.g. at Chat-Chin's hyphen). */}
                  <dd className="text-muted">
                    {fact.value.split(' / ').map((item, i) => (
                      <span key={item}>
                        {i > 0 && ' / '}
                        <span className="whitespace-nowrap">{item}</span>
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-2">
            {HERO_LINKS.map((link) => (
              <MagneticLink key={link.label} href={link.href}>
                {link.label}
              </MagneticLink>
            ))}
          </div>
        </Container>

        <Container
          width="wide"
          className="absolute inset-x-0 bottom-10 hidden sm:block"
        >
          <a
            href="#about"
            aria-label="Scroll to about"
            className="inline-flex text-muted transition-colors hover:text-accent"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className={prefersReducedMotion ? undefined : 'animate-bounce-slow'}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </a>
        </Container>
      </section>

      <Container width="wide" className="space-y-24 pb-8">
      <motion.section
        id="about"
        className="scroll-mt-16"
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={SECTION_VIEWPORT}
        transition={sectionRevealTransition}
      >
        <SectionHeading>About</SectionHeading>
        <div className="max-w-prose space-y-6 text-lg leading-relaxed text-muted sm:text-xl">
          {ABOUT.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <blockquote className="quote-serif border-l-[3px] border-border py-1 pl-6 text-2xl leading-snug text-pretty text-foreground sm:text-3xl">
            {/* A no-break space before the last word stops it wrapping onto a
                line of its own ("the fix." always travels together). */}
            {ABOUT.quote.replace(/ (\S+)$/, '\u00a0$1')}
          </blockquote>
          <p className="text-foreground">
            {ABOUT.cta.text}{' '}
            <a
              href={ABOUT.cta.href}
              className="text-accent-violet underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              {ABOUT.cta.link}
            </a>
            .
          </p>
        </div>
      </motion.section>

      <motion.section
        id="projects"
        ref={projectsRef}
        className="scroll-mt-16"
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={SECTION_VIEWPORT}
        transition={sectionRevealTransition}
      >
        <SectionHeading>Projects</SectionHeading>
        {/* The first project runs the full width; the rest sit two up. With
            three visible that's one big card over a pair, and the expanded
            list keeps filling in pairs. */}
        <div id="project-list" className="grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <div
              key={project.slug}
              ref={index === VISIBLE_PROJECTS ? firstRevealedRef : undefined}
              hidden={!showAllProjects && index >= VISIBLE_PROJECTS}
              className={index === 0 ? 'sm:col-span-2' : undefined}
            >
              <ProjectCard
                project={project}
                priority={index === 0}
                featured={index === 0}
              />
            </div>
          ))}
        </div>

        {PROJECTS.length > VISIBLE_PROJECTS && (
          <div className="mt-6 flex justify-center">
            <button
              ref={projectsToggleRef}
              type="button"
              aria-expanded={showAllProjects}
              aria-controls="project-list"
              onClick={showAllProjects ? collapseProjects : expandProjects}
              className={`${pillLinkClass} cursor-pointer gap-1.5 px-4 py-2`}
            >
              {showAllProjects ? 'Show fewer' : 'View projects'}
              <span aria-hidden="true">{showAllProjects ? '↑' : '↓'}</span>
            </button>
          </div>
        )}
      </motion.section>

      <motion.section
        id="timeline"
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={SECTION_VIEWPORT}
        transition={sectionRevealTransition}
      >
        <SectionHeading>Timeline</SectionHeading>
        <div className="flex flex-col space-y-2">
          {TIMELINE.map((entry) => (
            <div
              className="relative overflow-hidden rounded-2xl border border-border bg-surface p-[1px]"
              key={entry.id}
            >
              <Spotlight
                className="from-accent/20 via-accent-violet/15 to-accent/20 blur-2xl"
                size={64}
              />
              <div className="relative h-full w-full rounded-[15px] bg-surface p-5">
                <div className="relative flex w-full flex-col gap-1 sm:flex-row sm:justify-between">
                  <div>
                    <h3 className="text-xl font-normal text-foreground">
                      {entry.title}
                    </h3>
                    <p className="mt-1 max-w-prose text-lg text-muted">
                      {entry.description}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-base text-muted">
                    {entry.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="contact"
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={SECTION_VIEWPORT}
        transition={sectionRevealTransition}
      >
        {/* Two columns from lg up: the invitation on the left, the form on
            the right. Stacked below that. */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <div className="space-y-3">
            <SectionHeading>{CONTACT.heading}</SectionHeading>
            <p className="max-w-md text-lg text-pretty text-muted">
              {CONTACT.intro}
            </p>
            {/* Points at the form: down when stacked, right when side by
                side. Bounces unless motion is reduced. */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className={`mt-4 text-accent lg:-rotate-90 ${prefersReducedMotion ? '' : 'animate-bounce-slow'}`}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
          <ContactForm />
        </div>
      </motion.section>

      {BLOG_ENABLED && (
        <motion.section
          id="blog"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          transition={sectionRevealTransition}
        >
          <SectionHeading>Blog</SectionHeading>
          <div className="flex flex-col space-y-0">
            <AnimatedBackground
              enableHover
              className="h-full w-full rounded-lg bg-surface"
              transition={{
                type: 'spring',
                bounce: 0,
                duration: 0.2,
              }}
            >
              {BLOG_POSTS.map((post) => (
                <Link
                  key={post.uid}
                  className="-mx-3 rounded-xl px-3 py-3"
                  href={post.link}
                  data-id={post.uid}
                >
                  <div className="flex flex-col space-y-1">
                    <h3 className="font-normal text-foreground">{post.title}</h3>
                    <p className="text-muted">{post.description}</p>
                  </div>
                </Link>
              ))}
            </AnimatedBackground>
          </div>
        </motion.section>
      )}
      </Container>
    </motion.main>
  )
}
