import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ApplicationProvider } from '@/contexts/ApplicationContext'
import { AuthProvider } from '@/contexts/AuthContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Förderantrag - Vorauswahlverfahren',
  description: 'Investitionsbank Sachsen-Anhalt - Förderantrag Vorauswahlverfahren',
  keywords: ['Förderung', 'Antrag', 'Sachsen-Anhalt', 'Weiterbildung'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className={inter.className}>
        <AuthProvider>
          <ApplicationProvider>
            <div className="min-h-screen bg-gray-50">
              {children}
            </div>
          </ApplicationProvider>
        </AuthProvider>
      </body>
    </html>
  )
}