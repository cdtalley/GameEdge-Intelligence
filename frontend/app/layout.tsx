import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from './components/Navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'GameEdge Intelligence - Sports Betting Analytics Platform',
  description: 'Advanced sentiment analysis and customer segmentation platform for sports betting and fantasy sports with enterprise-grade ML capabilities.',
  keywords: [
    'sports betting',
    'analytics',
    'sentiment analysis',
    'customer segmentation',
    'machine learning',
    'dashboard',
    'business intelligence'
  ],
  authors: [{ name: 'GameEdge Intelligence Team' }],
  creator: 'GameEdge Intelligence',
  publisher: 'GameEdge Intelligence',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'GameEdge Intelligence - Sports Betting Analytics Platform',
    description: 'Advanced sentiment analysis and customer segmentation platform for sports betting and fantasy sports with enterprise-grade ML capabilities.',
    url: '/',
    siteName: 'GameEdge Intelligence',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'GameEdge Intelligence - Sports Betting Analytics Platform',
    description: 'Advanced sentiment analysis and customer segmentation platform for sports betting and fantasy sports with enterprise-grade ML capabilities.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="theme-color" content="#0ea5e9" />
        <meta name="msapplication-TileColor" content="#0ea5e9" />
      </head>
      <body className={`${inter.className} antialiased bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 min-h-screen`}>
        <div className="flex min-h-screen">
          <Navigation />
          <div className="flex-1 lg:ml-64">
            {children}
          </div>
        </div>
      </body>
    </html>
  )
}
