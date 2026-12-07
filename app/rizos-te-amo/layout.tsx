import type { Metadata, Viewport } from 'next'
import './advent.css'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
  title: '24 días de amor contigo | Yolanda & Sergio',
  description: 'Un diciembre mágico para nosotros, Yolanda. Un calendario de Adviento lleno de momentos, risas y recuerdos, con amor de Sergio.',
  icons: { icon: '/rizos-te-amo/icon.svg', apple: '/rizos-te-amo/apple-icon.png' },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#17372c' }

export default function AdventLayout({ children }: { children: React.ReactNode }) {
  return children
}
