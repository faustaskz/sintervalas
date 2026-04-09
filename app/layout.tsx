import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Sintervalas | Build with Art',
  description: 'UAB „Sintervalas" — statybos paslaugos: monolitinės konstrukcijos, mūro darbai, metalinės konstrukcijos, fasadų montavimas.',
  generator: 'v0.app',
  openGraph: {
    images: [{ url: '/icon.svg' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/icon.svg'],
  },
  icons: {
    icon: '/favicon-32x32.png',
    apple: '/favicon-32x32.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="lt" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
