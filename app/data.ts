// Edit this file to update the visible portfolio content.

type HeroLink = {
  label: string
  href: string
}

export type Media =
  | {
      type: 'image'
      src: string
      alt: string
      width: number
      height: number
      caption?: string
    }
  | {
      type: 'video'
      src: string
      poster: string
      alt: string
      width: number
      height: number
      caption?: string
    }

// An editorial mood board: images laid out in named slots, plus a palette
// strip, an info block and an optional stat bubble. Rendered by
// components/mood-board.tsx; slot positions live there.
export type MoodBoardSlot =
  | 'hero'
  | 'side'
  | 'a'
  | 'b'
  | 'c'
  | 'd'
  | 'e'
  | 'f'
  | 'g'
  | 'logo'

export type MoodBoard = {
  tiles: {
    slot: MoodBoardSlot
    src: string
    alt: string
    // CSS object-position for the crop, e.g. 'top' or '50% 30%'.
    position?: string
  }[]
  palette: { name: string; hex: string }[]
  details: { label: string; value: string }[]
  stat?: { value: string; label: string; note?: string }
  caption?: string
}

export type ProjectSection = {
  title: string
  body: string[]
  figures?: Media[]
  board?: MoodBoard
}

// A citable deposit of the project's code - a DOI-backed software record.
// Optional on every kind; omit it and the case-study page renders nothing.
type ProjectArchive = {
  // Leading word of the block, e.g. 'Archived'.
  status: string
  // Bare DOI. The page links it through doi.org.
  doi: string
  // One line under it: what the record is, and how it is licensed.
  note: string
}

// Shared by every project shape. These are the only fields the homepage card
// reads, so a new shape never means touching the card.
type ProjectBase = {
  slug: string
  title: string
  tagline: string
  tags: string[]
  year: string
  archive?: ProjectArchive
  thumbnail: Media
  // Falls back to the thumbnail when omitted.
  hero?: Media
  sections: ProjectSection[]
  // Has its own hand-built route at app/projects/<slug>/ instead of the
  // shared case-study template (e.g. a page with its own client palette).
  customPage?: boolean
}

// `kind` decides the metadata around the story - which links appear, whether
// the meta strip shows a stack or a role. The story itself is always sections.
type EngineeringProject = ProjectBase & {
  kind: 'engineering'
  stack: string[]
  links: { live?: string; demo?: string; github?: string }
}

type FounderProject = ProjectBase & {
  kind: 'founder'
  role: string
  links: { website?: string; facebook?: string; github?: string }
}

type DesignProject = ProjectBase & {
  kind: 'design'
  role: string
  links: { live?: string; figma?: string; video?: string }
}

// A standalone page outside the case-study route (e.g. a static HTML file in
// public/). Its card links straight to `href`, and it gets no /projects/<slug>
// page or sitemap row of its own.
type ConceptProject = ProjectBase & {
  kind: 'concept'
  href: string
}

export type Project =
  | EngineeringProject
  | FounderProject
  | DesignProject
  | ConceptProject

type TimelineEntry = {
  id: string
  title: string
  date: string
  description: string
}

type SocialLink = {
  label: string
  href: string
}

type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
}

// Matches the LinkedIn cover headline. The hero sets each entry on its own
// line; everywhere else (meta description, link previews) joins them.
const HERO_TAGLINE_LINES = ['I design. I build.', 'I make ideas work.']

export const HERO = {
  name: 'Ni Ni Tin Win',
  // Not shown on the page; used for the browser tab and link previews.
  title: 'Product Builder',
  tagline: HERO_TAGLINE_LINES.join(' '),
  taglineLines: HERO_TAGLINE_LINES,
  // Right-hand column of the hero: a short mono index, label then value.
  facts: [
    { label: 'roots', value: 'design / business / engineering' },
    { label: 'built', value: 'RoomFit / MatchingEngine / Chat-Chin' },
    { label: 'focus', value: 'AI products, from idea to launch' },
  ],
}

// Set to true to resume accepting resume requests. While false: the hero
// button is hidden, /resume shows a paused notice instead of the form, and
// the email API rejects `type: 'resume'` so saved links can't still submit.
export const RESUME_ENABLED = false

export const HERO_LINKS: HeroLink[] = [
  { label: 'GitHub', href: 'https://github.com/ninitwin4' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ni-ni-tin-win/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@journi_ni' },
  ...(RESUME_ENABLED
    ? [{ label: 'Resume', href: '/resume' } satisfies HeroLink]
    : []),
]

export const ABOUT = {
  paragraphs: [
    'I spent years operating and designing systems before realizing I wanted to be the person building them.',
    "Today I'm an operator turned builder. I combine product thinking, design, and hands-on engineering to turn ambiguous problems into working products.",
    'I built MatchingEngine, an open-source compatibility engine that bounds what the model can influence and validates its output in code, with an eval harness that catches ungrounded reasoning. Before that, a real-time voice agent wired to three live APIs, built and demoed in a day. Python, FastAPI, React.',
    "Now I'm building RoomFit, a room-matching platform in San Francisco.",
    'At an AI robotics startup, I joined with no prior experience in the field and was promoted after seven months. I automated a manual scheduling process, cutting planning from 5 hours to 1.5, and trained operators as the operation scaled from 25 to 130 across 10 sites. That work was the human layer behind AI training data.',
    "Operations taught me how systems break. Design taught me how to make them legible. Engineering let me ship the fix. If you're building something and think there could be a fit, feel free to reach out.",
  ],
}

export const PROJECTS: Project[] = [
  {
    kind: 'founder',
    slug: 'roomfit',
    title: 'RoomFit',
    tagline:
      'A matching platform that ranks San Francisco rooms by how you actually live, with the reason for every score.',
    tags: [
      'Founder',
      'Full-Stack',
      'Matching Platform',
      'Explainable Ranking',
      'Mobile-First',
    ],
    year: '2026',
    role: 'Founder - product and full-stack build',
    links: {
      website: 'https://joinroomfit.com',
      github: 'https://github.com/ninitwin4/roomfit',
    },
    thumbnail: {
      type: 'image',
      src: '/projects/roomfit/landing-macbook.jpg',
      alt: 'The RoomFit landing page on a MacBook Pro: "Find a room that fits." above a line drawing of the San Francisco skyline.',
      width: 1600,
      height: 1000,
    },
    sections: [
      {
        title: 'The Problem',
        body: [
          'When I moved to San Francisco, I had no network and no rental history. I tried Craigslist and nearly got scammed. Facebook groups were the best option left, and every listing in them was a stranger I had to guess about.',
          'Later, as the one listing a room, it took four to five weeks to find someone - in a city where an empty room means paying two rents.',
          "Every listing tells you the rent and the neighborhood. Almost none tell you what actually decides whether you'll be happy there: whether you'd live well with the people already in the house. And the sites that claim to match hand back an opaque percentage, with no way to tell whether 85% means the rent fits or the lifestyle does.",
        ],
      },
      {
        title: "What I'm Building",
        body: [
          'RoomFit ranks rooms by how you actually live. You set your budget, area, tidiness, how social you want the home to be, and your sleep schedule. Three hard filters drop the dealbreakers - too far over budget, pets, smoking - and the app tells you how many it ruled out and why, rather than silently shrinking the list.',
          'Every remaining room is scored across five factors, 20 points each, and every score opens into a receipt: where each point came from, with a plain-language reason. When a room ranks second instead of first, you should see why in one glance.',
          "It works for both sides. Hosts post rooms with photos; seekers save rooms and message the person rather than a listing, and anyone who messages a room has already been scored against it. It's mobile-first, built to be used on a phone while you're actually flat-hunting.",
        ],
        figures: [
          {
            type: 'image',
            src: '/projects/roomfit/landing-receipt.jpg',
            alt: 'The landing page section "Every match comes with a receipt." beside an example preferences card with budget, area, tidiness, social level, and sleep hours.',
            width: 1600,
            height: 954,
            caption:
              'The landing page makes one promise: five factors, each scored and explained.',
          },
          {
            type: 'image',
            src: '/projects/roomfit/app-iphone.jpg',
            alt: 'The RoomFit app on an iPhone: 95 rooms fit with 20 ruled out, a Noe Valley room scoring 88, and the start of its per-factor breakdown.',
            width: 1230,
            height: 1600,
            caption:
              'The app keeps it: 20 rooms ruled out and counted, and the receipt behind an 88.',
          },
        ],
      },
      {
        title: 'Key Decisions',
        body: [
          'No AI in the ranking. The scoring is deliberately boring - bounded, capped, and rule-based - so the same input always produces the same result, and every score can be explained. If language models come in, it will be to write explanations on top of the score, never inside it.',
          'The backend never touches the database. The stack is React and Vite, a FastAPI ranking service, and Supabase. The frontend holds the Supabase session and posts preferences and rooms to a stateless /rank endpoint, which scores and explains but holds no credentials and stores no user data. Row Level Security does the protecting: everyone can read listings, but only ever write their own.',
          "A dependency list that hasn't grown since week one: three packages on the frontend, three on the backend. Photo resizing, the swipeable gallery, avatars, and messaging are all built on stock browser APIs. Fewer moving parts to break, and nothing to keep patched.",
          "It's the same conviction as my Matching Engine, arrived at from the other direction. There, a model is allowed in but hard-capped; here, it's kept out of the ranking entirely. The two share concepts, not code.",
        ],
      },
      {
        title: 'Where It Is Now',
        body: [
          "RoomFit is in beta in San Francisco, opening neighborhood by neighborhood, with a waitlist deciding which areas go first. I'm building it with co-founder Vincent L.",
          'Three real testers have used it so far, and the first round of their feedback has shipped.',
        ],
      },
    ],
  },
  {
    kind: 'engineering',
    slug: 'kiki-voice-agent',
    title: 'Kiki Voice Agent',
    tagline:
      "A voice agent that sits in on a conversation between friends planning a trip, stays quiet until she's useful, and books the whole thing.",
    tags: ['Voice AI', 'Full-Stack', 'Python', 'React', 'Hackathon'],
    year: '2026',
    stack: [
      'Python',
      'FastAPI',
      'React 18',
      'TypeScript',
      'Vite',
      'Vocal Bridge (gpt-realtime-2)',
      'Sabre APIs',
      'PayPal Orders v2',
      'Render',
      'pytest',
    ],
    links: {
      demo: 'https://www.youtube.com/watch?v=K8ZU7JA9WYs',
      github: 'https://github.com/ninitwin4/kiki-voice-agent',
    },
    thumbnail: {
      type: 'image',
      src: '/projects/kiki/poster.jpg',
      alt: 'Kiki speaking mid-update as she moves a Maui trip to August: flight, hotel, minivan, and two activity cards re-dated, a live transcript, and a running total of $11,460 against a $12,000 budget.',
      width: 1440,
      height: 1062,
    },
    hero: {
      type: 'video',
      src: '/projects/kiki/demo-loop.mp4',
      poster: '/projects/kiki/poster.jpg',
      alt: 'Kiki demo: two friends plan a Maui trip, Kiki books flights, hotel, minivan and activities, then moves the whole trip from rainy November to dry August in one step.',
      width: 1440,
      height: 1062,
      caption:
        'A walkthrough of the real interface, driven by its scripted demo mode - no live voice or API calls. The narrated demo is on YouTube.',
    },
    sections: [
      {
        title: 'The Idea',
        body: [
          'Planning a trip with friends happens in conversation: who is coming, when, and what everyone can spend. Then someone has to go away and turn that conversation into bookings - and redo them when the plan changes.',
          'Kiki sits in on that conversation. She listens to two people at once and only speaks when she is addressed by name or finds something that matters. When the plan is settled, she books it.',
          'Built at the DeepLearning.AI Voice AI Hackathon in July 2026, where I was team lead of a team of two. I built Kiki full-stack, end to end: a real-time voice agent, a FastAPI backend, and a React interface.',
        ],
      },
      {
        title: 'What the Demo Shows',
        body: [
          'Ni Ni (a party of two) and RC (a party of three, including a five-year-old) plan Maui for the first week of November. Kiki books flights, a hotel, a minivan, and two activities.',
          "Then she raises that early November is Maui's rainy season - and RC won't travel in the rain. One call moves the entire trip to dry August: all four vendors re-date and re-price together, and the total goes from $9,170 to $11,460, still under the $12,000 budget.",
          "She also keeps track of what people asked for along the way: RC's group wants local and vegetarian food, and Ni Ni asked to be reminded to pack deodorant and a hair mask.",
        ],
      },
      {
        title: 'Key Decisions',
        body: [
          'One call re-books everything. A single /trip/rebook endpoint re-dates and re-prices flights, hotel, transport, and activities together, and anything already booked stays booked. Changing the dates of a trip should be one decision, not four.',
          'One source of truth. The voice agent only sends thin signals - "the flight card changed" - and the UI then re-reads the whole trip from one endpoint. The numbers on screen can never drift from the backend, because the screen never keeps its own copy.',
          'Degradation first. Every card renders independently, so one vendor failing degrades only its own card while the rest of the trip carries on. The demo deliberately shows the car rental failing and recovering.',
        ],
      },
      {
        title: 'Real and Mock Integrations',
        body: [
          'Kiki was integrated and verified against live Sabre APIs - real flight fares, travel seasonality, and Maui hotel search - and ran real PayPal sandbox orders. Voice tokens were minted server-side, so the API key never reached the browser.',
          "Curated mock bookings kept the demo safe, and expired credentials degrade silently instead of breaking the flow. Raw captured responses in the repo's evidence folder show the integrations were live.",
          'There is no hosted live demo: live voice needs a paid plan, and the free-tier backend cold-starts slowly. The repository and the narrated video are the reliable way to see it.',
        ],
      },
    ],
  },
  {
    kind: 'design',
    slug: 'at-last',
    customPage: true,
    title: 'AT LAST',
    tagline:
      'From two drafts to one investor-ready system: the deck, the teaser, the data room and the website.',
    tags: ['Product Design', 'Strategy', 'Hospitality', 'Real Estate'],
    year: '2026',
    role: 'Product Design & Strategy (part-time)',
    links: {},
    thumbnail: {
      type: 'image',
      src: '/projects/at-last/thumb.jpg',
      alt: 'AT LAST case study: an agave field at night beside the title on an olive panel.',
      width: 1600,
      height: 900,
    },
    sections: [],
  },
  {
    kind: 'engineering',
    slug: 'matching-engine',
    title: 'Matching Engine',
    tagline:
      'A domain-agnostic AI matching engine - one scoring core, any industry, from housing to healthcare.',
    tags: ['Python', 'FastAPI', 'Claude API', 'React', 'Evals'],
    year: '2026',
    stack: [
      'Python',
      'FastAPI',
      'Anthropic Claude API',
      'React',
      'Tailwind',
      'Vite',
      'pytest',
    ],
    links: {
      live: 'https://ninitwin4.github.io/matching-engine/',
      demo: 'https://www.youtube.com/watch?v=FQaMMsk5KHk',
      github: 'https://github.com/ninitwin4/matching-engine',
    },
    archive: {
      status: 'Archived',
      doi: '10.5281/zenodo.22699739',
      note: 'Citable software record on Zenodo · v1.1.0 · MIT licensed',
    },
    thumbnail: {
      type: 'image',
      src: '/projects/matching-engine/housing-ui.png',
      alt: 'The Matching Engine interface showing a ranked list of roommate matches with explainable scores.',
      width: 1600,
      height: 1537,
    },
    sections: [
      {
        title: 'The Problem',
        body: [
          'Most matching products are built for a single vertical - a roommate app, a dating app, a hiring tool - with the matching logic fused to that one use case. Change the industry and you rewrite the engine.',
          'I wanted to separate the two: a generic scoring engine that knows only entities, attributes, constraints, and weights, and per-domain config files describing what those mean for a given industry. The engine is the product; each domain is a consumer.',
          'Housing is the first reference implementation. Healthcare - patient to therapist - is the second, added as a config file and seed data with the engine running unchanged.',
        ],
        figures: [
          {
            type: 'image',
            src: '/projects/matching-engine/healthcare.png',
            alt: 'The same engine scoring the healthcare domain, matching patients to therapists.',
            width: 1600,
            height: 1267,
            caption:
              'The same engine, a different config file: healthcare added without touching the scoring core.',
          },
        ],
      },
      {
        title: 'How It Works',
        body: [
          'Matching runs as a three-tier pipeline. Tier 0 filters on hard gates - location, licensure, gender requirements - so incompatible pairs are removed before scoring rather than ranked low. Tier 1 computes a deterministic 0-90 base score from structured attributes, combining hard constraints, similarity scoring where alike is better, and complementary scoring where one side’s strength fills the other’s need.',
          'Tier 2 is a bounded LLM nuance layer. It reads free-text bios for signal the structured fields cannot capture and applies a bonus of at most ±10 - hard-capped in code, not by prompt - to top candidates only, with graceful fallback to deterministic-only scoring if the model call fails.',
          'Scores are computed in both directions and the lower one is displayed. A match is only as strong as its least-enthusiastic side.',
        ],
      },
      {
        title: 'Key Decisions',
        body: [
          'A deterministic core with a bounded AI bonus, not an LLM verdict. The tempting build is to hand both profiles to a model and let it return a score. That is unexplainable and unstable across runs. Constraining the model to a capped adjustment on top of a deterministic base meant every score could be decomposed and shown to the user - base, AI delta, final - and a bad model day could never invert a ranking.',
          'Tiering the pipeline for cost, not just correctness. Running the LLM layer only on candidates that survive filtering and rank near the top cut LLM calls by 86% against a naive score-everything approach, with no measurable loss in match quality.',
          'Evals before features. The scoring logic is validated by an eval harness with authored golden pairs plus an LLM-judged groundedness check on the AI bonus. Every significant decision is recorded as an ADR in the repo, which is what made it safe to add a second domain without fear of silently regressing the first.',
        ],
      },
      {
        title: 'Security & Scope',
        body: [
          'I triaged security by risk rather than treating it as all-or-nothing. Handled: the API key lives in a gitignored environment file and is never committed, and the AI bonus is contained in code so it can never override a hard constraint.',
          'Planned before any public deployment: rate limiting on the LLM-backed endpoint so a public link cannot run up API cost, and deliberate input separation for prompt-injection handling on user-authored bios - the ±10 cap already limits the blast radius.',
          'Out of scope by design: authentication and PII. This is a portfolio demo on synthetic seed data. The healthcare domain demonstrates domain-agnosticism only - it is not a clinical product and makes no medical claims.',
        ],
      },
    ],
  },
  {
    kind: 'concept',
    slug: 'open-roles',
    title: 'Open Roles — Fit Receipt Concept',
    tagline:
      "Work-authorization filters and personal fit receipts for job seekers, built on MatchingEngine's scoring approach.",
    tags: ['Concept', 'Fit Receipts', 'Explainable Ranking', 'Job Search'],
    year: '2026',
    href: '/concepts/open-roles.html',
    thumbnail: {
      type: 'image',
      src: '/projects/open-roles/thumb.jpg',
      alt: 'The Open Roles concept: an open_roles job board with a "Why this fits you" receipt for a Product Designer role and a filter panel including Work Authorization.',
      width: 1600,
      height: 1000,
    },
    sections: [],
  },
  {
    kind: 'design',
    slug: 'tedx-cstu',
    title: 'TEDxCSTU',
    tagline:
      'The full visual identity for an officially licensed TEDx event on inclusive and affordable AI education.',
    tags: ['Visual Identity', 'Event Design', 'Print', 'Video'],
    year: '2024',
    role: 'Sole designer on the organizing committee',
    links: {
      video:
        'https://www.youtube.com/playlist?list=PLU5Wd6udQgZst6U9Ff_LfjUH0qtZFIipM',
    },
    thumbnail: {
      type: 'image',
      src: '/projects/tedx-cstu/stage-audience.jpg',
      alt: 'The TEDxCSTU stage seen from behind the audience: red TEDx and white CSTU letters above a round red carpet, with rows of seats on either side of the aisle.',
      width: 1600,
      height: 900,
    },
    sections: [
      {
        title: 'Overview',
        body: [
          'TEDxCSTU was an officially licensed TEDx event held on July 28, 2024, in Milpitas, CA, on the theme "Inclusive and Affordable AI Education", for about 80–100 attendees in person.',
          "I was the sole designer on the 10–15 person organizing committee, invited by the university's co-founder after my earlier design work for CSTU. I worked from planning and ideation through design and final video editing, in Canva and Adobe Creative Cloud.",
        ],
      },
      {
        title: 'The Challenge',
        body: [
          'One visual identity for an AI-themed event, built within the TEDx brand guidelines.',
        ],
      },
      {
        title: 'Approach',
        body: [
          'The speakers and topics centered on AI and technology, so I built a modern, tech-driven visual identity.',
          'It works within the TEDx guidelines: the signature TEDx red, with black and white typography.',
          'Two motifs recur throughout: dotted-grid accents, and a robot hand reaching toward a human hand, linking AI with people.',
          'Other committee members supplied speaker bios, photos, and schedules. I turned them into every visual element of the event.',
        ],
      },
      {
        title: 'Deliverables',
        body: [
          'The visual identity and logo files in red, white, and black variants; a printed program booklet; call-for-speakers graphics; "Our Speakers" announcement graphics; individual speaker cards; and the video intro that opens the published talks.',
        ],
        board: {
          tiles: [
            {
              slot: 'hero',
              src: '/projects/tedx-cstu/hero.jpg',
              alt: 'A still from the TEDxCSTU video intro: a robot hand reaching toward a human hand in front of a glowing network sphere.',
            },
            {
              slot: 'side',
              src: '/projects/tedx-cstu/speaker-card.jpg',
              alt: 'An "Our Speaker" card on black: a speaker photo in a red ring beside the talk topic, title and bio, with TEDxCSTU set vertically down the right edge.',
              position: '50% 30%',
            },
            {
              slot: 'a',
              src: '/projects/tedx-cstu/booklet-cover.jpg',
              alt: 'The program booklet cover: the TEDxCSTU logo, TEDxCSTU set vertically in red and black, the date, and red dotted-grid accents.',
              position: 'top',
            },
            {
              slot: 'b',
              src: '/projects/tedx-cstu/booklet-schedule.jpg',
              alt: "The booklet's schedule page: the day's sign-ins, sessions and breaks as red time pills beside a vertical red SCHEDULE band.",
              position: 'top',
            },
            {
              slot: 'c',
              src: '/projects/tedx-cstu/speakers.jpg',
              alt: 'An "Our Speakers" announcement on black: six speaker photos in red rings with their titles, the event date, and TEDxCSTU set vertically.',
              position: 'top',
            },
            {
              slot: 'd',
              src: '/projects/tedx-cstu/nominate-speaker.jpg',
              alt: 'The "Share Your Great Idea, Nominate a Great Speaker!" graphic: the TEDxCSTU logo, talk topics, the date, the venue and a QR code beside a stage microphone photo.',
            },
            {
              slot: 'e',
              src: '/projects/tedx-cstu/speakers-lineup.jpg',
              alt: 'The full speaker lineup: 24 portraits in red rings, each with a name and title, beside a vertical red SPEAKERS band.',
              position: '50% 30%',
            },
            {
              slot: 'f',
              src: '/projects/tedx-cstu/event-day.jpg',
              alt: 'Four photos from event day: the designer with others in front of the TEDxCSTU backdrop and on the red carpet.',
            },
            {
              slot: 'g',
              src: '/projects/tedx-cstu/mark.jpg',
              alt: 'The TEDx mark over the university name, from the video intro, with dotted-grid accents and a red arc.',
            },
            {
              slot: 'logo',
              src: '/projects/tedx-cstu/logo.png',
              alt: 'The TEDxCSTU logo: TEDx in red and CSTU in black.',
            },
          ],
          palette: [
            { name: 'TEDx red', hex: '#EB0028' },
            { name: 'Black', hex: '#000000' },
            { name: 'White', hex: '#FFFFFF' },
          ],
          details: [
            { label: 'Date', value: 'July 28, 2024' },
            { label: 'Place', value: 'Milpitas, CA' },
            { label: 'Theme', value: 'Inclusive and Affordable AI Education' },
            { label: 'Role', value: 'Sole designer' },
          ],
          stat: {
            value: '1.7M+',
            label: 'views, 2024–25',
            note: 'as of Nov 2026',
          },
          caption:
            'Booklet, call-for-speakers and speaker graphics, the logo, a still from the video intro, and photos from event day.',
        },
      },
      {
        title: 'Outcome',
        body: [
          '16 talks from the 2024 event were published on the official TEDx Talks YouTube channel, opening with my video intro: 679,872 combined views (as of Nov 16, 2026).',
          'The intro was reused for the 2025 TEDxCSTU event, where one talk alone has 1,061,451 views.',
          'Together, talks opening with my intro have passed 1.7 million views.',
        ],
      },
      {
        title: 'Reflection',
        body: [
          'Being the only designer meant every piece, from the booklet to the speaker cards to the video intro, had to feel like one event. Building the identity first and reusing it everywhere is what made that possible. Staying on from early planning through final video editing also showed me how design decisions carry downstream, and how much smoother things go when one person holds the visual system end to end.',
        ],
      },
    ],
  },
  {
    kind: 'design',
    slug: 'emptorix',
    title: 'Emptorix AI',
    tagline:
      'Early-stage AI platform bringing business intelligence to customer success workflows.',
    tags: [
      'Product Design',
      'Front-End',
      'Data Visualization',
      'Responsive Web',
    ],
    year: '2024',
    role: 'Product Designer & Front-End Developer',
    links: {
      figma:
        'https://www.figma.com/proto/NbRSmCHvJQPwLg6DjqA1j3/Home-Page_Emptorix?node-id=3-2&viewport=919%2C585%2C0.5&t=XWIZ6pURWyHnIwiR-1&scaling=contain&content-scaling=fixed&page-id=0%3A1',
    },
    thumbnail: {
      type: 'image',
      src: '/projects/emptorix/macbook.jpg',
      alt: 'The Emptorix home page on a MacBook Pro, with a polygon-mesh face beside the headline "What Truly Matters to Customers?"',
      width: 1600,
      height: 1000,
    },
    sections: [
      {
        title: 'The Problem',
        body: [
          'Emptorix was an early-stage startup with research to share and no website to share it on. Everything lived in PowerPoint decks and spreadsheets: index scores, percentage lifts, industry rankings, and long paragraphs explaining what they meant.',
          'Slides like that work in a pitch meeting, where someone walks you through them. A website has no presenter. The numbers were the whole argument, and in slide form a visitor would scroll right past them.',
        ],
      },
      {
        title: 'What I Did',
        body: [
          'I built the site from a blank canvas: the visual design in Figma and the front-end build, delivered in three-week milestones.',
          'Most of the work was translation. I rebuilt each slide as something a visitor could read at a glance. A ten-segment wheel maps the dimensions behind the index, quadrant maps show where brands sit against each other, ranking tables replace pages of scores, and certificates mark the category winners.',
          'It took more than one pass. The first version leaned on bright color and large stat callouts; the final one moved to a darker, more editorial layout with serif headlines.',
          'Before handoff, I tested the UI across major browsers and device breakpoints and fixed the layout inconsistencies that came up, leaving a clean, release-ready front end on desktop and mobile.',
        ],
        figures: [
          {
            type: 'image',
            src: '/projects/emptorix/dimensions.jpg',
            alt: 'A section titled "10 Key Dimensions Reveal a Brand\'s Values" beside a ten-segment wheel around the EmpTorix Social Connection Index.',
            width: 1600,
            height: 486,
            caption:
              'Ten dimensions behind the index, in a single diagram instead of a slide of text.',
          },
          {
            type: 'image',
            src: '/projects/emptorix/iterations.jpg',
            alt: 'A Figma canvas of six desktop frames for the Accelerator Hub pages, progressing from a grey wireframe to high-fidelity layouts, with comment pins on several frames.',
            width: 1600,
            height: 1294,
            caption:
              'The messy middle: Accelerator Hub pages across six passes, from grey wireframe to high fidelity, with review comments still pinned. Zoom in for detail.',
          },
        ],
      },
    ],
  },
  {
    kind: 'design',
    slug: 'cstu-veteran',
    title: 'CSTU Veteran Admissions',
    tagline:
      'Designed a veteran admissions site from scratch for a university newly approved to enroll veterans.',
    tags: ['Product Design', 'Information Architecture', 'Web', 'Figma'],
    year: '2023',
    role: 'Product Designer - sole designer, owned the project end to end from concept to launch',
    links: {
      live: 'https://www.cstu.edu/pages/admission/international_students/veteran.html?v=b5658dd8f1',
      figma:
        'https://www.figma.com/design/AppUFeekmfmiNTgMYyYNeT/CSTU-Veteran-Web?node-id=0-1&t=rNfJa0QvvkHnf70L-1',
    },
    thumbnail: {
      type: 'image',
      src: '/projects/cstu-veteran/landing.jpg',
      alt: 'The CSTU veteran education landing page shown on a laptop.',
      width: 1600,
      height: 788,
    },
    sections: [
      {
        title: 'The Problem',
        body: [
          'The university had just received approval to enroll veteran students but had nothing to point them to. Prospective veterans needed a clear path to eligibility, benefits, and applying - none of which existed yet.',
        ],
      },
      {
        title: 'What I Did',
        body: [
          'I started from a blank page: defined the site structure and content hierarchy, designed every screen, and worked through to launch.',
          'The core challenge was sitting between two sides - what veterans needed to know to apply, and what the university was required to present. I structured the site so the institution’s information landed in the order veterans actually needed it.',
        ],
        figures: [
          {
            type: 'image',
            src: '/projects/cstu-veteran/benefits.jpg',
            alt: 'The tuition benefits section listing GI Bill entitlements, above a section listing certificate, bachelor, and master programs.',
            width: 1600,
            height: 800,
            caption:
              'Benefits and GI Bill eligibility come before programs - the question veterans ask first, answered first.',
          },
          {
            type: 'image',
            src: '/projects/cstu-veteran/mobile.jpg',
            alt: 'The CSTU veteran page on mobile, showing the hero, headline, and Veterans at CSTU section.',
            width: 1073,
            height: 1300,
            caption: 'The same hierarchy carried through to mobile.',
          },
          {
            type: 'image',
            src: '/projects/cstu-veteran/in-context.jpg',
            alt: 'A veteran in uniform reading the CSTU veteran education page on a laptop.',
            width: 1600,
            height: 1280,
            caption: 'The launched site.',
          },
        ],
      },
    ],
  },
  {
    kind: 'founder',
    slug: 'chat-chin',
    title: 'Chat Chin',
    tagline:
      "Myanmar's first car-servicing app - roadside help, workshops, parts, and reviews in one place. Co-founded and grown to 2,000+ users.",
    tags: ['Founder', 'Product 0→1', 'Mobile', '2,000+ users'],
    year: '2019',
    role: 'Co-founder - product and design, end to end',
    links: {
      website: 'https://chat-chin.com',
      facebook: 'https://www.facebook.com/ChatChinn',
    },
    thumbnail: {
      type: 'image',
      src: '/projects/chat-chin/cover.jpg',
      alt: 'The Chat Chin logo and app icon on a phone home screen.',
      width: 1600,
      height: 1000,
    },
    hero: {
      type: 'video',
      src: '/projects/chat-chin/motion-logo.mp4',
      poster: '/projects/chat-chin/cover.jpg',
      alt: 'The animated Chat Chin brand logo.',
      width: 1920,
      height: 1080,
    },
    sections: [
      {
        title: 'The Market Gap',
        body: [
          'I spent five years working in my family’s automotive business in Myanmar. In that time I kept seeing the same gap, and nobody was solving it.',
          'If your car broke down in the middle of the road, you were on your own. There was no reliable way to find a trustworthy workshop nearby, no way to know what a fair price looked like, no way to call for roadside help and know someone would actually come. For female drivers especially, that meant being stranded somewhere unfamiliar with no good options.',
          'The information existed - it was just scattered across word of mouth, Facebook pages, and whoever you happened to know. Nothing brought it together.',
        ],
      },
      {
        title: 'What We Built',
        body: [
          'I co-founded Chat Chin, Myanmar’s first car-servicing mobile app: a single place for everything to do with your car. Think Yelp, but for drivers.',
          'Location-based search to find what is actually near you. Roadside assistance when you are stranded. Listings for car workshops and parts retailers, with reviews and ratings so drivers could tell the good ones from the rest. Live fuel prices, insurance, and emergency services in one hub on the home screen.',
        ],
        figures: [
          {
            type: 'image',
            src: '/projects/chat-chin/homepage.png',
            alt: 'The Chat Chin app home screen with services, emergency, insurance, and fuel shortcuts.',
            width: 962,
            height: 1400,
            caption:
              'The home screen: every car-related need as one entry point, with live fuel prices surfaced up front.',
          },
          {
            type: 'image',
            src: '/projects/chat-chin/listing.png',
            alt: 'A Chat Chin workshop listing showing ratings, reviews, call and directions actions, and a map.',
            width: 962,
            height: 1400,
            caption:
              'A workshop listing - ratings, reviews, one-tap call and directions. The trust layer that did not exist before.',
          },
        ],
      },
      {
        title: 'Outcome',
        body: [
          'We took Chat Chin from concept to a live product with 2,000+ users. I owned product and design end to end - defining what to build, designing the experience, and shipping it into a market that had never had a product like it.',
        ],
      },
    ],
  },
]

function compact<T>(items: (T | '' | false | undefined | null)[]): T[] {
  return items.filter((item): item is T => Boolean(item))
}

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug)
}

// Each shape stores its own link fields; this flattens them into one ordered
// row so the case-study page renders every kind identically.
export function getProjectLinks(project: Project): HeroLink[] {
  switch (project.kind) {
    case 'engineering':
      return compact([
        project.links.demo && { label: 'Watch demo', href: project.links.demo },
        project.links.live && { label: 'Live site', href: project.links.live },
        project.links.github && { label: 'GitHub', href: project.links.github },
      ])
    case 'founder':
      return compact([
        project.links.website && {
          label: 'Visit site',
          href: project.links.website,
        },
        project.links.facebook && {
          label: 'Facebook',
          href: project.links.facebook,
        },
        project.links.github && {
          label: 'GitHub',
          href: project.links.github,
        },
      ])
    case 'design':
      return compact([
        project.links.live && { label: 'Live site', href: project.links.live },
        project.links.figma && { label: 'Figma', href: project.links.figma },
        project.links.video && {
          label: 'Watch the talks',
          href: project.links.video,
        },
      ])
    case 'concept':
      return []
  }
}

export function getProjectMeta(project: Project): { label: string; value: string }[] {
  const year = { label: 'Year', value: project.year }
  switch (project.kind) {
    case 'engineering':
      return [year, { label: 'Stack', value: project.stack.join(' · ') }]
    case 'concept':
      return [year]
    default:
      return [year, { label: 'Role', value: project.role }]
  }
}

// Where a project's card goes: its own page for concepts, else its case study.
export function getProjectHref(project: Project): string {
  return project.kind === 'concept' ? project.href : `/projects/${project.slug}`
}

// Whether app/projects/[slug] renders this project. Concepts live outside the
// route entirely; custom pages have their own app/projects/<slug>/ route.
export function usesSharedCaseStudy(project: Project): boolean {
  return project.kind !== 'concept' && !project.customPage
}

// Public-tier copy for the AT LAST case study (app/projects/at-last). Client
// confidentiality: no financial figures, and the advisory firm and founder
// are never named.
export const AT_LAST = {
  eyebrow: 'Portfolio case study · Hospitality',
  title: 'AT LAST',
  subtitle:
    'From two drafts to one investor-ready system: the deck, the teaser, the data room and the website.',
  meta: [
    { label: 'Role', value: 'Product design & strategy' },
    { label: 'Deliverables', value: 'Deck, teaser, data room, website' },
    { label: 'Year', value: '2026' },
  ],
  website: 'https://www.designgroup42.com/in-the-field',
  about:
    "A high-desert hospitality estate was preparing to raise capital. The material existed in two drafts that didn't agree: an advisory firm's dense market and financial analysis, and the founder's story outline. The goal was a 45-slide deck that flows, with the deeper detail moved into a data room, and a website refresh.",
  roleLead: 'Think like a PM, build like an engineer.',
  role: [
    {
      title: 'Strategy',
      tag: 'Strategy thinking',
      body: 'Merged the two drafts into one investor story. Set the financial model as the single source of truth, and decided what belongs in the deck and what goes to the data room.',
    },
    {
      title: 'Structure',
      tag: 'PM thinking',
      body: 'Planned who sees what: an open teaser, the full deck under NDA, and a data room for diligence.',
    },
    {
      title: 'Design',
      tag: 'Design craft',
      body: 'Built the design system (type, palette, grid and photo treatment) and applied it across the deck, teaser and documents, and the website refresh. Rendered the concept site plan.',
    },
  ],
  pages: [
    {
      src: '/projects/at-last/system.jpg',
      alt: 'The At Last design system: olive, linen, stone and ink swatches with display and text type specimens.',
      width: 780,
      height: 595,
      label: 'Design system',
    },
    {
      src: '/projects/at-last/site-plan.jpg',
      alt: 'The site plan page with its text and labels blurred.',
      width: 1680,
      height: 944,
      label: 'Site plan',
    },
    {
      src: '/projects/at-last/farm.jpg',
      alt: 'The Farm & Spirit page: an agave field at night beside blurred story text.',
      width: 1680,
      height: 944,
      label: 'Farm & Spirit',
    },
    {
      src: '/projects/at-last/use-of-funds.jpg',
      alt: 'The use of funds page with every figure blurred, beside a Joshua tree photo.',
      width: 1680,
      height: 944,
      label: 'Use of funds · figures redacted',
    },
  ],
  outcome: [
    { value: '45', label: 'Investor deck slides' },
    { value: '7', label: 'Story sections' },
    { value: '3', label: 'Disclosure tiers' },
    { value: '1', label: 'Source of truth' },
  ],
  confidentiality:
    'Financial figures and text blurred for client confidentiality.',
}

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'product-building',
    title: 'Building products end to end: strategy, design, code, GTM',
    date: '2026 — Present',
    description:
      'Shipped MatchingEngine, RoomFit and a voice agent; led design and strategy for a hospitality capital raise.',
  },
  {
    id: 'ai-data-operations',
    title: 'AI Data Operations at a robotics company',
    date: '2024',
    description: 'Supported AI model training and robotics troubleshooting.',
  },
  {
    id: 'tedx-cstu',
    title: 'Sole designer for TEDxCSTU',
    date: '2024',
    description:
      'Visual identity, print, and the video intro for an officially licensed TEDx event on AI education.',
  },
  {
    id: 'design-ai-products',
    title: 'Designed AI-adjacent product experiences',
    date: '2023',
    description:
      'Designed a veteran admissions portal; front-end design for an AI insights platform.',
  },
  {
    id: 'formal-design-study',
    title: 'Began formal study in product and graphic design',
    date: '2022',
    description: 'Studied in San Francisco.',
  },
  {
    id: 'chat-chin-founded',
    title: "Co-founded Chat-Chin, Myanmar's first car-servicing app",
    date: '2019',
    description: 'Grew the app to 2,000+ users.',
  },
]

// Invitation above the contact form; the arrow below it points at the form.
export const CONTACT = {
  heading: "Let's build together",
  intro:
    'Have a product idea, an open role, or a problem worth solving? Send me a note.',
}

export const FOOTER_SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/ninitwin4' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ni-ni-tin-win/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@journi_ni' },
]

// Blog files stay in app/blog. Set this to true and render BLOG_POSTS
// from app/page.tsx when you want to show blog links again.
export const BLOG_ENABLED = false

export const BLOG_POSTS: BlogPost[] = []
