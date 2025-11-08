'use client'

import { useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, AlertCircle, FileText, Home } from 'lucide-react'

export default function SuccessPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const ref = searchParams.get('ref')
  const type = searchParams.get('type') as 'regular' | 'provisional' | null

  if (!ref || !type) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Ungültige Anfrage</h1>
          <Link
            href="/portal/dashboard"
            className="text-[#004A8F] hover:underline"
          >
            Zurück zum Portal
          </Link>
        </div>
      </div>
    )
  }

  const isProvisional = type === 'provisional'

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#004A8F] via-[#0066B3] to-[#0088CC] flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            {isProvisional ? (
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center">
                <AlertCircle className="w-12 h-12 text-yellow-600" />
              </div>
            ) : (
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
            )}
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 text-center mb-3">
            {isProvisional ? 'Vorläufig eingereicht!' : 'Erfolgreich eingereicht!'}
          </h1>

          {/* Reference Number */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 text-center mb-1">Ihre Referenznummer:</p>
            <p className="text-2xl font-mono font-bold text-[#004A8F] text-center">{ref}</p>
          </div>

          {/* Message */}
          {isProvisional ? (
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                Ihr Antrag wurde vorläufig eingereicht. Um die Bearbeitung zu beschleunigen, reichen Sie bitte die fehlenden Nachweise nach:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Vollmacht (falls Unternehmensantrag)</li>
                <li>Ausweisdokument (falls Antrag für Dritte)</li>
              </ul>
              <p className="text-sm text-gray-600">
                Sie erhalten in Kürze eine E-Mail mit weiteren Informationen und Anweisungen zum Nachreichen der Unterlagen.
              </p>
            </div>
          ) : (
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                Ihr Antrag wurde erfolgreich eingereicht und wird nun geprüft.
              </p>
              <p className="text-sm text-gray-600">
                Sie erhalten in Kürze eine Bestätigungs-E-Mail mit allen Details. Die Bearbeitung kann bis zu 4 Wochen dauern.
              </p>
            </div>
          )}

          {/* Info Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <FileText className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">Dokumentenverwaltung</h3>
                  <p className="text-xs text-gray-600">
                    Alle Ihre Dokumente finden Sie in Ihrem Portal unter "Dokumente".
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">Status verfolgen</h3>
                  <p className="text-xs text-gray-600">
                    Verfolgen Sie den Bearbeitungsstatus in Ihrem Dashboard.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/portal/dashboard"
              className="flex-1 bg-gradient-to-r from-[#004A8F] to-[#0066B3] text-white py-3 px-6 rounded-lg hover:shadow-lg transition-all font-medium text-center flex items-center justify-center space-x-2"
            >
              <Home className="w-5 h-5" />
              <span>Zum Dashboard</span>
            </Link>
            <Link
              href="/applications/new"
              className="flex-1 bg-white border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-50 transition-all font-medium text-center"
            >
              Neuer Antrag
            </Link>
          </div>

          {/* Help Text */}
          <p className="text-xs text-gray-500 text-center mt-6">
            Bei Fragen wenden Sie sich bitte an unseren Support unter support@investitionsbank-demo.de
          </p>
        </div>
      </div>
    </div>
  )
}
