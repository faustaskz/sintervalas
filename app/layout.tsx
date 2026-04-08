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
  title: 'Ilgas Amžius | Statome amžiams',
  description: 'UAB „Ilgas Amžius" — statybos ir renovacijos paslaugos Vilniuje. Kokybė, kuri išlieka.',
  generator: 'v0.app',
  openGraph: {
    images: [{ url: '/ilgasamzius.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/ilgasamzius.png'],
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
