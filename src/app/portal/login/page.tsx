'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { ExternalLink, ArrowLeft, X, CreditCard, CheckCircle, Smartphone } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const programId = searchParams.get('programId')

  const [showModal, setShowModal] = useState(false)
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1)
  const [loginType, setLoginType] = useState<'person' | 'company'>('person')

  const handlePersonLogin = () => {
    setLoginType('person')
    setShowModal(true)
    setCurrentStep(1)
  }

  const handleCompanyLogin = () => {
    setLoginType('company')
    setShowModal(true)
    setCurrentStep(1)
  }

  const handleStartAuth = () => {
    setCurrentStep(2)

    // Simulate authentication
    setTimeout(() => {
      setCurrentStep(3)

      // Redirect after showing success
      setTimeout(() => {
        const redirectUrl = programId
          ? `/antrag/start?programId=${programId}`
          : '/portal/dashboard'
        router.push(redirectUrl)
      }, 2000)
    }, 3000)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setCurrentStep(1)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-5xl w-full">
        <div className="bg-[#004A8F] rounded-t-lg px-8 py-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-white/90 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm font-medium">Zurück zum Förderfinder</span>
          </Link>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded flex items-center justify-center">
              <span className="text-[#004A8F] font-bold text-lg">IB</span>
            </div>
            <span className="text-white font-semibold text-lg">Demo Investitionsbank</span>
          </div>
        </div>

        <div className="bg-white rounded-b-lg shadow-xl p-8">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              Anmelden im Kundenportal
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Melden Sie sich mit Ihrer digitalen Identität an. Beim ersten Login wird automatisch ein Konto für Sie erstellt.
            </p>
          </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-2xl border-2 border-gray-200 overflow-hidden hover:border-gray-300 transition-all flex flex-col">
            <div className="p-8 flex flex-col flex-1">
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-black rounded-full"></div>
                    <div className="w-2 h-2 bg-[#DD0000] rounded-full"></div>
                    <div className="w-2 h-2 bg-[#FFCE00] rounded-full"></div>
                  </div>
                  <span className="text-2xl font-bold text-black">
                    bund<span className="text-gray-500 italic">ID</span>
                  </span>
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-black mb-4">
                Für Personen
              </h2>

              <p className="text-gray-900 mb-6 flex-1 text-base">
                mit <strong className="text-black">Online-Ausweis</strong> oder <strong className="text-black">ELSTER-Zertifikat</strong> anmelden.
              </p>

              <button
                onClick={handlePersonLogin}
                className="w-full bg-[#475569] text-white px-6 py-4 rounded hover:bg-[#334155] transition-colors font-bold text-base flex items-center justify-center space-x-2 shadow-md"
              >
                <ExternalLink className="h-5 w-5" />
                <span>Anmelden</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-2xl border-2 border-gray-200 overflow-hidden hover:border-gray-300 transition-all flex flex-col">
            <div className="p-8 flex flex-col flex-1">
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-2xl font-bold text-black">
                    MEIN <span className="text-[#004A8F]">UNTERNEHMENS-</span>
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 h-8 bg-gray-400 rounded"></div>
                  <span className="text-2xl font-bold text-[#004A8F]">KONTO</span>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-black mb-4">
                Für Unternehmen
              </h2>

              <p className="text-gray-900 mb-6 flex-1 text-base">
                mit <strong className="text-black">ELSTER-Organisationszertifikat</strong> anmelden.
              </p>

              <button
                onClick={handleCompanyLogin}
                className="w-full bg-[#475569] text-white px-6 py-4 rounded hover:bg-[#334155] transition-colors font-bold text-base flex items-center justify-center space-x-2 shadow-md"
              >
                <ExternalLink className="h-5 w-5" />
                <span>Anmelden</span>
              </button>
            </div>
          </div>
        </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-bold text-gray-900 mb-3">Wichtige Information</h3>
            <ul className="text-sm text-gray-700 space-y-2">
              <li>• Bei der ersten Anmeldung wird automatisch ein Konto für Sie erstellt</li>
              <li>• Ihre Daten werden sicher über die BundID-Infrastruktur übertragen</li>
              <li>• Nach erfolgreicher Anmeldung können Sie direkt Förderanträge stellen</li>
              <li>• Sie benötigen einen gültigen Online-Ausweis, ELSTER-Zertifikat oder ELSTER-Organisationszertifikat</li>
            </ul>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Fragen zur Anmeldung?{' '}
              <a
                href="mailto:support@demo-investitionsbank.de"
                className="text-[#004A8F] hover:underline font-medium"
              >
                Kontaktieren Sie unseren Support
              </a>
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <Link href="/impressum" className="hover:text-[#004A8F] transition-colors">
                Impressum
              </Link>
              <p>© 2025 Demo IB, Frankfurt am Main</p>
            </div>
          </div>
        </div>
      </div>

      {/* BundID Authentication Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Ausweisen</h2>
              <button
                onClick={handleCloseModal}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Step Indicator - Always Visible */}
            <div className="px-6 pt-6">
              <div className="flex items-center justify-center space-x-4 mb-8">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 font-bold text-lg ${
                  currentStep >= 1 ? 'border-[#004A8F] bg-[#004A8F] text-white' : 'border-gray-300 text-gray-400'
                }`}>
                  1
                </div>
                <div className={`w-16 h-0.5 ${currentStep >= 2 ? 'bg-[#004A8F]' : 'bg-gray-300'}`}></div>
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 font-bold text-lg ${
                  currentStep >= 2 ? 'border-[#004A8F] bg-[#004A8F] text-white' : 'border-gray-300 text-gray-400'
                }`}>
                  2
                </div>
                <div className={`w-16 h-0.5 ${currentStep >= 3 ? 'bg-[#004A8F]' : 'bg-gray-300'}`}></div>
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 font-bold text-lg ${
                  currentStep >= 3 ? 'border-[#007A3D] bg-[#007A3D] text-white' : 'border-gray-300 text-gray-400'
                }`}>
                  3
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="px-6 pb-6">
              {/* Step 1: Checklist */}
              {currentStep === 1 && (
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    Haben Sie alles für die Anmeldung?
                  </h3>
                  <p className="text-sm text-gray-700 mb-4">
                    Bitte halten Sie Folgendes bereit, um sich mit Ihrem Online-Ausweis anzumelden.
                  </p>

                  <div className="space-y-3 mb-6">
                    {/* Item 1: Online-Ausweis */}
                    <div className="flex items-center space-x-3 pb-3 border-b border-gray-200">
                      <div className="w-12 h-12 rounded-full border-2 border-gray-900 flex items-center justify-center flex-shrink-0">
                        <CreditCard className="h-5 w-5 text-gray-900" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base font-bold text-gray-900">Ihren Online-Ausweis</h4>
                      </div>
                    </div>

                    {/* Item 2: PIN */}
                    <div className="flex items-center space-x-3 pb-3 border-b border-gray-200">
                      <div className="w-12 h-12 rounded-full border-2 border-gray-900 flex items-center justify-center flex-shrink-0">
                        <div className="text-center">
                          <div className="text-sm font-bold text-gray-900">PIN</div>
                          <div className="text-[10px] text-gray-900">••••••</div>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base font-bold text-gray-900">
                          Ihre persönliche 6-stellige PIN oder die 5-stellige Transport-PIN
                        </h4>
                      </div>
                    </div>

                    {/* Item 3: Smartphone/Card reader */}
                    <div className="flex items-center space-x-3 pb-3 border-b border-gray-200">
                      <div className="w-12 h-12 rounded-full border-2 border-gray-900 flex items-center justify-center flex-shrink-0">
                        <Smartphone className="h-5 w-5 text-gray-900" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base font-bold text-gray-900">
                          Ihr Smartphone oder Kartenlesegerät
                        </h4>
                      </div>
                    </div>

                    {/* Item 4: AusweisApp */}
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full border-2 border-gray-900 flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20 3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM8 17H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V7h2v2zm6 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2zm6 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z"/>
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base font-bold text-gray-900">
                          Installierte und geöffnete AusweisApp auf Ihrem Smartphone und Ihrem Laptop/PC
                        </h4>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleStartAuth}
                    className="w-full bg-[#475569] text-white px-6 py-3 rounded hover:bg-[#334155] transition-colors font-bold text-base"
                  >
                    WEITER MIT AUSWEISAPP
                  </button>
                </div>
              )}

              {/* Step 2: Authenticating with Spinner */}
              {currentStep === 2 && (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-[#004A8F] mb-6"></div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Authentifizierung läuft...
                  </h3>
                  <p className="text-gray-600 text-center max-w-md">
                    Bitte halten Sie Ihren Ausweis an das Lesegerät und geben Sie Ihre PIN ein.
                  </p>
                </div>
              )}

              {/* Step 3: Success */}
              {currentStep === 3 && (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="w-20 h-20 bg-[#007A3D] rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Verifizierung erfolgreich!
                  </h3>
                  <p className="text-lg text-gray-600 text-center max-w-md">
                    Du wirst in das Kundenportal weitergeleitet
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
