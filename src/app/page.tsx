'use client'

import Link from 'next/link'
import { ArrowRight, Search, FileText, Users, User, LogOut } from 'lucide-react'
import { useAuth, useAuthActions } from '@/contexts/AuthContext'

export default function HomePage() {
  const { state } = useAuth()
  const { logout } = useAuthActions()
  return (
    <div className="min-h-screen bg-white">
      {/* IB Header */}
      <header className="ib-header">
        <div className="container mx-auto px-4">
          {/* Top Navigation */}
          <div className="flex items-center justify-between py-3 border-b border-white/20">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded bg-white/20 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">IB</span>
                </div>
                <span className="text-white font-medium">Demo Investitionsbank</span>
              </div>
              <nav className="hidden lg:flex items-center space-x-6">
                <span className="text-white/90 hover:text-white transition-colors cursor-pointer">Unternehmen</span>
                <span className="text-white font-medium">Privatpersonen</span>
                <span className="text-white/90 hover:text-white transition-colors cursor-pointer">Öffentliche Einrichtungen</span>
                <span className="text-white/90 hover:text-white transition-colors cursor-pointer">Gründer</span>
                <span className="text-white/90 hover:text-white transition-colors cursor-pointer">Gesundheit & Pflege</span>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-white/90 text-sm">📞 0800 123 4567</span>
              {state.isAuthenticated && state.user ? (
                <div className="flex items-center space-x-3">
                  <Link
                    href="/portal"
                    className="flex items-center space-x-2 text-white/90 hover:text-white transition-colors text-sm"
                  >
                    <User className="h-4 w-4" />
                    <span>{state.user.firstName} {state.user.lastName}</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="flex items-center space-x-1 text-white/90 hover:text-white transition-colors text-sm"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>ABMELDEN</span>
                  </button>
                </div>
              ) : (
                <Link href="/portal" className="text-white/90 hover:text-white transition-colors text-sm">
                  ANMELDEN
                </Link>
              )}
            </div>
          </div>

          {/* Main Header Content */}
          <div className="py-12">
            <h1 className="text-5xl font-bold text-white mb-4">
              FÖRDERFINDER
            </h1>
            <p className="text-white/90 text-xl max-w-3xl mb-8">
              Beantragen Sie hier Förderungen und Finanzierungen der Demo Investitionsbank.<br />
              Ihre Vorteile: jederzeit verfügbar, digital und sicher, übersichtlich und transparent
            </p>
            <Link 
              href="/fordersuche"
              className="btn-outline text-lg px-8 py-4 inline-flex items-center space-x-3"
            >
              <span>FÖRDERUNG FINDEN</span>
              <ArrowRight className="h-6 w-6" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow">
            <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <Search className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              FÖRDERUNG FINDEN
            </h3>
            <p className="text-gray-600 mb-6">
              Entdecken Sie passende Förderungen und Finanzierungen für Ihr Vorhaben
            </p>
            <Link 
              href="/fordersuche"
              className="btn-primary w-full justify-center"
            >
              Jetzt suchen
            </Link>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <FileText className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              ANTRAG STELLEN
            </h3>
            <p className="text-gray-600 mb-4">
              Beantragen Sie Ihre Förderung schnell und sicher online
            </p>
            {state.isAnonymous && (
              <p className="text-sm text-gray-500 mb-6">
                Starten Sie anonym oder melden Sie sich an
              </p>
            )}
            <Link
              href="/antrag/start"
              className="btn-primary w-full justify-center"
            >
              Antrag starten
            </Link>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow">
            <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
              <Users className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              BERATUNG
            </h3>
            <p className="text-gray-600 mb-6">
              Lassen Sie sich persönlich von unseren Experten beraten
            </p>
            <Link 
              href="/portal"
              className="btn-primary w-full justify-center"
            >
              Beratung anfragen
            </Link>
          </div>
        </div>

        {/* Information Section */}
        <div className="bg-blue-50 rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ihre Vorteile
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Jederzeit verfügbar
              </h3>
              <p className="text-gray-600">
                24/7 online erreichbar für Ihre Förderanträge
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Digital und sicher
              </h3>
              <p className="text-gray-600">
                Sichere Datenübertragung und digitale Bearbeitung
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Übersichtlich und transparent
              </h3>
              <p className="text-gray-600">
                Klare Struktur und nachvollziehbare Prozesse
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="h-8 w-8 rounded bg-white/20 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">IB</span>
                </div>
                <span className="text-white font-medium">Investitionsbank</span>
              </div>
              <p className="text-gray-300 text-sm">
                Demo
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Service</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/fordersuche" className="text-gray-300 hover:text-white">Förderfinder</Link></li>
                <li><Link href="/portal" className="text-gray-300 hover:text-white">Kundenportal</Link></li>
                <li><Link href="/antrag/start" className="text-gray-300 hover:text-white">Antrag stellen</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Kontakt</h4>
              <ul className="space-y-2 text-sm">
                <li className="text-gray-300">📞 0800 123 4567</li>
                <li className="text-gray-300">Montag - Freitag</li>
                <li className="text-gray-300">8:00 - 18:00 Uhr</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Rechtliches</h4>
              <ul className="space-y-2 text-sm">
                <li><span className="text-gray-300">Impressum</span></li>
                <li><span className="text-gray-300">Datenschutz</span></li>
                <li><span className="text-gray-300">Barrierefreiheit</span></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 Demo Investitionsbank. Alle Rechte vorbehalten.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}