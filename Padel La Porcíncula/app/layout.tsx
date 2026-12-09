import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DemoDataProvider } from '@/context/demo-data-provider'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Pádel Indoor La Porciúncula | Mallorca',
  description: 'Pádel indoor, tenis outdoor y academia deportiva en Mallorca. Descubre Pádel Indoor La Porciúncula.',
  generator: 'v0.app',

}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0A0C0F',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <body className="antialiased font-sans">
        <DemoDataProvider>{children}</DemoDataProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
