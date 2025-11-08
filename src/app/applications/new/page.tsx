'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, FileText, Clock, Shield, CheckCircle } from 'lucide-react'
import { createDraft } from '@/lib/api/draftsService'
import { getProgramManifest } from '@/lib/mockApplicationData'

export default function NewApplicationPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const programId = searchParams.get('program') || 'prog_kmu_2026'

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const manifest = getProgramManifest(programId)

  const handleStart = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const { draft } = await createDraft({ programId })

      // Decide where to navigate based on program requirements
      if (manifest?.requiresCompanyObligations && manifest.allows.length > 1) {
        // Show context selection first
        router.push(`/applications/${draft.id}/context`)
      } else {
        // Go directly to form
        router.push(`/applications/${draft.id}/form`)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ein Fehler ist aufgetreten')
      setIsLoading(false)
    }
  }

  if (!manifest) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md text-center">
          <div className="text-red-600 mb-4">
            <FileText className="h-12 w-12 mx-auto" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Programm nicht gefunden</h1>
          <p className="text-gray-600 mb-6">
            Das angeforderte Förderprogramm konnte nicht gefunden werden.
          </p>
          <Link
            href="/portal/dashboard"
            className="inline-block bg-[#004A8F] text-white px-6 py-3 rounded-lg hover:bg-[#003870] transition-colors"
          >
            Zurück zum Portal
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#004A8F] via-[#0066B3] to-[#0088CC]">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/portal/dashboard" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#004A8F] rounded flex items-center justify-center">
                <span className="text-white font-bold">IB</span>
              </div>
              <span className="text-gray-900 font-semibold">Demo Investitionsbank</span>
            </Link>
            <Link
              href="/portal/dashboard"
              className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
            >
              Zurück zum Portal
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Program Info Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-8">
            <div className="mb-8">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-4">
                <FileText className="w-4 h-4 mr-2" />
                Neuer Antrag
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {manifest.programName}
              </h1>
              <p className="text-lg text-gray-600">
                Starten Sie Ihren Förderantrag. Sie können jederzeit pausieren und später fortfahren.
              </p>
            </div>

            {/* Allowed applicant types */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
              <h3 className="font-semibold text-gray-900 mb-3">
                Wer kann einen Antrag stellen?
              </h3>
              <div className="space-y-2">
                {manifest.allows.includes('self') && (
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Privatpersonen</span>
                  </div>
                )}
                {manifest.allows.includes('company') && (
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Unternehmen</span>
                  </div>
                )}
                {manifest.allows.includes('public_body') && (
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Öffentliche Einrichtungen</span>
                  </div>
                )}
                {manifest.allows.includes('third_person') && (
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Antragstellung für Dritte (mit Vollmacht)</span>
                  </div>
                )}
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Jederzeit speichern</h4>
                  <p className="text-sm text-gray-600">
                    Ihr Fortschritt wird automatisch gespeichert
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Sicher & verschlüsselt</h4>
                  <p className="text-sm text-gray-600">
                    Ihre Daten sind geschützt
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Flexible Einreichung</h4>
                  <p className="text-sm text-gray-600">
                    Auch ohne vollständige Unterlagen möglich
                  </p>
                </div>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}

            {/* CTA */}
            <button
              onClick={handleStart}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#004A8F] to-[#0066B3] text-white py-4 px-6 rounded-xl hover:shadow-xl transition-all duration-200 font-semibold text-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Antrag wird erstellt...</span>
                </>
              ) : (
                <>
                  <span>Antrag starten</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>

          {/* Info Box */}
          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg">
            <h3 className="font-semibold text-gray-900 mb-3">Was Sie benötigen</h3>
            <ul className="text-sm text-gray-700 space-y-2">
              <li>• Ihre persönlichen Daten bzw. Unternehmensdaten</li>
              <li>• Projektbeschreibung und Finanzplanung</li>
              <li>• Bei Unternehmensanträgen: ggf. Vollmacht (kann nachgereicht werden)</li>
              <li>• Bei Antragstellung für Dritte: Ausweis der Person (kann nachgereicht werden)</li>
            </ul>
            <p className="text-xs text-gray-500 mt-4">
              <strong>Hinweis:</strong> Sie können den Antrag auch ohne vollständige Nachweise einreichen.
              In diesem Fall wird Ihre Einreichung als vorläufig markiert.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
