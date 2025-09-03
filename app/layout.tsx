import type { Metadata } from 'next'
import './globals.css'
import UmamiScript from '@/components/Analytics/UmamiScript'
import AnalyticsProvider from '@/components/Analytics/AnalyticsProvider'

export const metadata: Metadata = {
  title: 'PeerConnect - Анонимная поддержка когда "накрыло" | P2P терапия',
  description: 'Поговори с тем, кто понимает твою боль. Анонимная P2P поддержка 24/7 всего за 1990₽/месяц вместо 20000₽ за терапию.',
  keywords: 'психологическая поддержка, p2p терапия, анонимный чат, ментальное здоровье, выгорание, тревожность',
  openGraph: {
    title: 'Мы рядом, когда «НАКРЫЛО»',
    description: 'Найди поддержку от тех, кто прошел через то же самое. Анонимно и доступно.',
    type: 'website',
    locale: 'ru_RU',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className="antialiased">
        <UmamiScript />
        <AnalyticsProvider>
          {children}
        </AnalyticsProvider>
      </body>
    </html>
  )
}
