import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { StoreProvider } from '@/lib/store'

import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'PAJ Toluca | Pastoral de Adolescentes y Jovenes',
  description:
    'Pastoral de Adolescentes y Jovenes de la Arquidiocesis de Toluca. Comunidad, eventos, recursos y tienda para la juventud.',
}

export const viewport: Viewport = {
  themeColor: '#1e2a38',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  )
}
