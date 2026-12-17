import type { Metadata, Viewport } from 'next'
import { Fraunces, Geist, Geist_Mono, Poppins } from 'next/font/google'
import './globals.css'
import { Footer } from './footer'
import { ThemeProvider } from 'next-themes'
import { Analytics } from '@vercel/analytics/next'
import { HERO } from './data'
import { WEBSITE_URL } from '@/lib/constants'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Browser bar colour; follows the visitor's OS preference.
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f0fc' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0d12' },
  ],
}

const siteTitle = `${HERO.name} — ${HERO.title}`

export const metadata: Metadata = {
  metadataBase: new URL(WEBSITE_URL),
  alternates: {
    canonical: '/',
  },
  title: {
    default: siteTitle,
    template: `%s | ${HERO.name}`,
  },
  description: HERO.tagline,
  openGraph: {
    title: siteTitle,
    description: HERO.tagline,
    url: WEBSITE_URL,
    siteName: HERO.name,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: siteTitle,
    description: HERO.tagline,
  },
  icons: {
    icon: [{ url: '/icon', type: 'image/png', sizes: '32x32' }],
    apple: [{ url: '/apple-icon', type: 'image/png', sizes: '180x180' }],
  },
}

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

// Display face for the hero name only - body copy stays Geist.
const displayFont = Poppins({
  variable: '--font-display',
  subsets: ['latin'],
  weight: '700',
})

// Italic serif for the About pull quote only.
const quoteFont = Fraunces({
  variable: '--font-quote',
  subsets: ['latin'],
  style: 'italic',
  weight: '500',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} ${displayFont.variable} ${quoteFont.variable} font-sans tracking-tight antialiased`}
      >
        <ThemeProvider
          enableSystem={false}
          attribute="class"
          storageKey="theme"
          defaultTheme="light"
        >
          <div className="flex min-h-screen w-full flex-col">
            {/* No width cap here - pages own their own Container so the hero
                can run full-bleed. */}
            <div className="relative w-full flex-1">{children}</div>
            <Footer />
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
