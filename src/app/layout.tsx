import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ApplicationProvider } from '@/contexts/ApplicationContext'
import { AuthProvider } from '@/contexts/AuthContext'
import { VariantProvider } from '@/contexts/VariantContext'
import { VariantToggle } from '@/components/ui/VariantToggle'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Förderantrag - Antragsverfahren',
  description: 'Demo Investitionsbank - Förderantrag Antragsverfahren',
  keywords: ['Förderung', 'Antrag', 'Demo', 'Weiterbildung'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className={inter.className}>
        <VariantProvider>
          <AuthProvider>
            <ApplicationProvider>
              <div className="min-h-screen bg-gray-50">
                {children}
                <VariantToggle />
              </div>
            </ApplicationProvider>
          </AuthProvider>
        </VariantProvider>
      </body>
    </html>
  )
}