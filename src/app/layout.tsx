import './globals.css'
import Providers from '@/components/providers/Providers'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'HotelFinder — Search Hotels Worldwide',
    template: '%s | HotelFinder',
  },
  description:
    'Find and book the best hotels worldwide. Filter by location, check-in/check-out dates, and guest count. Real-time map-based hotel search.',
  keywords: ['hotel search', 'book hotels', 'accommodation', 'hotel finder', 'travel'],
  openGraph: {
    title: 'HotelFinder — Search Hotels Worldwide',
    description:
      'Find and book the best hotels worldwide. Real-time map-based hotel search with filters.',
    type: 'website',
    locale: 'en_US',
    siteName: 'HotelFinder',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HotelFinder — Search Hotels Worldwide',
    description: 'Find and book the best hotels worldwide.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}