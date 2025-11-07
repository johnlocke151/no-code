'use client'

import { useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { UserCircle, UserPlus, Eye, ArrowRight, Shield, Clock, CheckCircle } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useVariant } from '@/contexts/VariantContext'
import { VARIANTS } from '@/types/variant'

export default function PortalEntryPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { state: authState } = useAuth()
  const { state: variantState, trackEvent } = useVariant()

  const programId = searchParams.get('programId')
  const variant = searchParams.get('variant') || variantState.variant

  // Redirect if already authenticated
  useEffect(() => {
    if (authState.isAuthenticated && authState.user) {
      const redirectUrl = programId
        ? `/antrag/start?programId=${programId}`
        : '/portal'
      router.push(redirectUrl)
    }
  }, [authState.isAuthenticated, authState.user, programId, router])

  useEffect(() => {
    trackEvent('entry_path_viewed', { programId, variant })
  }, [])

  const variantInfo = VARIANTS[variantState.variant]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-4">
              <div className="h-10 w-10 bg-gradient-to-r from-primary to-accent rounded-xl flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-sm">IB</span>
              </div>
              <div>
                <span className="text-slate-900 font-bold text-lg">Demo Investitionsbank</span>
                <div className="text-slate-600 text-sm font-medium">Kundenportal</div>
              </div>
            </Link>
            <Link
              href="/"
              className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium"
            >
              Zurück zur Startseite
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
              <Shield className="w-4 h-4 mr-2" />
              Sicher • Digital • Transparent
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="text-primary">Willkommen</span> im{' '}
              <span className="text-slate-900">Kundenportal</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              Wählen Sie, wie Sie fortfahren möchten. Mit einem Konto können Sie Ihre
              Anträge speichern, verwalten und jederzeit darauf zugreifen.
            </p>

            {/* Current Variant Info */}
            <div className="mt-8 inline-flex items-center space-x-3 bg-slate-100 px-4 py-3 rounded-xl">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-slate-700">
                <strong>Aktive Variante:</strong> {variantInfo.name}
              </span>
            </div>
          </div>

          {/* Options Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {/* Option 1: Sign In */}
            <div className="bg-white rounded-2xl border-2 border-slate-200 shadow-lg hover:shadow-xl hover:border-blue-300 transition-all duration-200 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-6 text-white">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mb-4">
                  <UserCircle className="h-8 w-8" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Anmelden</h2>
                <p className="text-white/90 text-sm">
                  Bereits registriert? Melden Sie sich an.
                </p>
              </div>
              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm">
                      Zugriff auf gespeicherte Anträge
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm">
                      Verwaltung aller Dokumente
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm">
                      Echtzeit-Statusverfolgung
                    </span>
                  </li>
                </ul>
                <Link
                  href={`/portal/login${programId ? `?programId=${programId}` : ''}`}
                  onClick={() =>
                    trackEvent('entry_option_selected', {
                      option: 'sign_in',
                      programId,
                    })
                  }
                  className="block w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-semibold text-center hover:shadow-lg hover:scale-105 transition-all duration-200"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <span>Jetzt anmelden</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              </div>
            </div>

            {/* Option 2: Register */}
            <div className="bg-white rounded-2xl border-2 border-emerald-300 shadow-xl hover:shadow-2xl hover:border-emerald-400 transition-all duration-200 overflow-hidden relative">
              {/* Recommended Badge */}
              <div className="absolute top-4 right-4 z-10">
                <div className="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                  EMPFOHLEN
                </div>
              </div>

              <div className="bg-gradient-to-r from-emerald-500 to-green-500 p-6 text-white">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mb-4">
                  <UserPlus className="h-8 w-8" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Registrieren</h2>
                <p className="text-white/90 text-sm">
                  Neu hier? Erstellen Sie ein Konto.
                </p>
              </div>
              <div className="p-6">
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-4">
                  <p className="text-xs text-emerald-800 font-medium">
                    {variantInfo.description}
                  </p>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm">
                      Anträge speichern und fortsetzen
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm">
                      Dokumente hochladen
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm">
                      Anträge vollständig einreichen
                    </span>
                  </li>
                </ul>
                <Link
                  href={`/portal/register?variant=${variant}${programId ? `&programId=${programId}` : ''}`}
                  onClick={() =>
                    trackEvent('entry_option_selected', {
                      option: 'register',
                      variant,
                      programId,
                    })
                  }
                  className="block w-full bg-gradient-to-r from-emerald-500 to-green-500 text-white px-6 py-3 rounded-xl font-bold text-center hover:shadow-lg hover:scale-105 transition-all duration-200"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <span>Konto erstellen</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              </div>
            </div>

            {/* Option 3: Continue Anonymously */}
            <div className="bg-white rounded-2xl border-2 border-slate-200 shadow-lg hover:shadow-xl hover:border-slate-300 transition-all duration-200 overflow-hidden">
              <div className="bg-gradient-to-r from-slate-600 to-slate-700 p-6 text-white">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mb-4">
                  <Eye className="h-8 w-8" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Anonym fortfahren</h2>
                <p className="text-white/90 text-sm">
                  Erkunden Sie das Portal unverbindlich.
                </p>
              </div>
              <div className="p-6">
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4">
                  <div className="flex items-start space-x-2">
                    <Clock className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-800 font-medium">
                      <strong>Eingeschränkter Zugriff:</strong> Sie können keine Anträge
                      speichern oder einreichen.
                    </p>
                  </div>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-slate-400 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm">
                      Formulare ansehen und ausfüllen
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <X className="h-5 w-5 text-slate-300 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-400 text-sm line-through">
                      Anträge speichern
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <X className="h-5 w-5 text-slate-300 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-400 text-sm line-through">
                      Anträge einreichen
                    </span>
                  </li>
                </ul>
                <Link
                  href={programId ? `/antrag/start?programId=${programId}` : '/portal'}
                  onClick={() =>
                    trackEvent('entry_option_selected', {
                      option: 'anonymous',
                      programId,
                    })
                  }
                  className="block w-full bg-slate-100 border-2 border-slate-300 text-slate-700 px-6 py-3 rounded-xl font-semibold text-center hover:bg-slate-200 hover:border-slate-400 transition-all duration-200"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <span>Ohne Anmeldung starten</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div className="bg-gradient-to-r from-blue-50 via-cyan-50 to-blue-50 border border-blue-200 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Benötigen Sie Hilfe?
            </h3>
            <p className="text-lg text-slate-600 mb-6 max-w-2xl mx-auto">
              Unser Support-Team steht Ihnen bei Fragen zur Registrierung oder Anmeldung
              gerne zur Verfügung.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:0800-123-4567"
                className="inline-flex items-center justify-center space-x-2 bg-white text-primary border-2 border-primary/20 px-6 py-3 rounded-xl font-semibold hover:bg-primary/5 hover:border-primary/40 transition-all duration-200"
              >
                <span>📞 0800 123 4567</span>
              </a>
              <a
                href="mailto:support@demo-investitionsbank.de"
                className="inline-flex items-center justify-center space-x-2 bg-white text-primary border-2 border-primary/20 px-6 py-3 rounded-xl font-semibold hover:bg-primary/5 hover:border-primary/40 transition-all duration-200"
              >
                <span>📧 support@demo-investitionsbank.de</span>
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

// Missing X icon import
function X({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  )
}
