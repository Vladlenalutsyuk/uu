import '../src/global.css'
import type { Metadata } from 'next'
import Header from '../src/components/Header'

export const metadata: Metadata = {
  title: 'Movie App',
  description: 'Movie app on Next.js',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body>
        <Header />
        {children}
      </body>
    </html>
  )
}