import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Заполнение документов',
  description: 'Автоматическое заполнение документов ГПХ',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
