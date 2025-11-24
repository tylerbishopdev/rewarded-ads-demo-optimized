import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Rewarded Ads Demo by Ezoic',
  description: 'Created by Ezoic | www.ezoic.com',
  keywords: ['Rewarded Ads', 'Ezoic', 'Demo', 'Showcase'],
  robots: 'index, follow',
  icons: {
    icon: '/favicon.ico',
  },
  authors: [{ name: 'Ezoic', url: 'https://www.ezoic.com' }],
  openGraph: {
    title: 'Rewarded Ads Demo by Ezoic',
    description: 'Created by Ezoic | www.ezoic.com',
    url: 'https://rewarded-ads-demo.ezoic.com',
    siteName: 'Rewarded Ads Demo by Ezoic',
    images: [{ url: '/og-image.png' }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
