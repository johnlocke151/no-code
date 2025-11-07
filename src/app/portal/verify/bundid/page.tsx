'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { X, CheckCircle, AlertCircle, ArrowRight, Smartphone, CreditCard } from 'lucide-react'
import { useAuth, useAuthActions } from '@/contexts/AuthContext'
import { useVariant } from '@/contexts/VariantContext'

export default function BundIDVerificationPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { state: authState } = useAuth()
  const { updateProfile } = useAuthActions()
  const { trackEvent } = useVariant()

  const [step, setStep] = useState<'checklist' | 'connect' | 'authenticating' | 'success'>('checklist')
  const programId = searchParams.get('programId')
  const type = searchParams.get('type') // 'person' or 'company'

  const handleStartAuth = () => {
    trackEvent('bundid_auth_started', { programId, type })
    setStep('connect')
  }

  const handleSetupReader = () => {
    trackEvent('bundid_reader_setup', { programId, type })
    setStep('authenticating')

    // Simulate authentication process
    setTimeout(() => {
      trackEvent('bundid_verification_successful', { programId, type })

      if (authState.user) {
        updateProfile({
          verificationStatus: 'verified',
          bundIdVerified: true,
          bundIdVerifiedAt: new Date().toISOString(),
          registrationType: 'bundid',
        })
      }

      setStep('success')
    }, 3000)
  }

  const handleContinue = () => {
    const redirectUrl = programId
      ? `/antrag/start?programId=${programId}`
      : '/portal/dashboard'
    router.push(redirectUrl)
  }

  const handleCancel = () => {
    router.push('/portal/login')
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-12">
      <div className="max-w-3xl w-full">

        {/* Checklist Step */}
        {step === 'checklist' && (
          <div className="bg-white rounded-lg shadow-xl overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h1 className="text-3xl font-bold text-gray-900">
                Haben Sie alles für die Anmeldung?
              </h1>
              <button
                onClick={handleCancel}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Content */}
            <div className="p-8">
              <p className="text-gray-700 mb-8">
                Bitte halten Sie Folgendes bereit, um sich mit Ihrem Online-Ausweis anzumelden. Unsicher wie es geht?{' '}
                <a href="#" className="text-[#004A8F] hover:underline">
                  Hier finden Sie ein Erklärvideo dazu.
                </a>
              </p>

              {/* Checklist Items */}
              <div className="space-y-6 mb-8">
                {/* Item 1 */}
                <div className="flex items-start space-x-4 pb-6 border-b border-gray-200">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full border-2 border-gray-900 flex items-center justify-center">
                    <CreditCard className="h-8 w-8 text-gray-900" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-gray-900">Ihren Online-Ausweis</h3>
                      <button className="text-gray-400 hover:text-gray-600">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-start space-x-4 pb-6 border-b border-gray-200">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full border-2 border-gray-900 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-xl font-bold">PIN</div>
                      <div className="text-xs">••••••</div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-gray-900">
                        Ihre persönliche 6-stellige PIN oder die 5-stellige Transport-PIN
                      </h3>
                      <button className="text-gray-400 hover:text-gray-600">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex items-start space-x-4 pb-6 border-b border-gray-200">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full border-2 border-gray-900 flex items-center justify-center">
                    <Smartphone className="h-8 w-8 text-gray-900" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-gray-900">Ihr Smartphone oder Kartenlesegerät</h3>
                      <button className="text-gray-400 hover:text-gray-600">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Item 4 - Error State */}
                <div className="flex items-start space-x-4 pb-6 border-b-2 border-red-500">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full border-2 border-gray-900 flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold text-gray-900">
                        Installierte und geöffnete AusweisApp auf Ihrem Smartphone und Ihrem Laptop/PC
                      </h3>
                      <button className="text-gray-400 hover:text-gray-600">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                    <div className="bg-red-50 border border-red-200 rounded p-3 mt-2">
                      <p className="text-sm text-red-800">
                        Die AusweisApp ist auf Ihrem Gerät nicht geöffnet. Bitte starten Sie die AusweisApp, um mit der Identifizierung fortzufahren.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Button */}
              <button
                onClick={handleStartAuth}
                className="w-full bg-[#475569] text-white px-6 py-4 rounded font-bold text-lg hover:bg-[#334155] transition-colors"
              >
                WEITER MIT AUSWEISAPP
              </button>
            </div>
          </div>
        )}

        {/* Connect Card Reader Step */}
        {step === 'connect' && (
          <div className="bg-white rounded-lg shadow-xl overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <button
                onClick={handleCancel}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <X className="h-5 w-5" />
                <span className="font-medium">Abbrechen</span>
              </button>
              <h1 className="text-3xl font-bold text-[#004A8F]">
                Ausweisen
              </h1>
              <div className="w-20"></div>
            </div>

            {/* Content */}
            <div className="p-12 text-center">
              {/* Card Reader Illustration */}
              <div className="mb-8">
                <svg className="w-32 h-32 mx-auto text-[#004A8F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="4" y="6" width="16" height="12" rx="2" strokeWidth="2" />
                  <path d="M8 10h8M8 14h4" strokeWidth="2" strokeLinecap="round" />
                  <path d="M12 6c0-1 1-2 2-2s2 1 2 2" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="18" cy="8" r="1.5" fill="currentColor" />
                  <path d="M15 9c1 0 2 1 2 2s-1 2-2 2-2-1-2-2 1-2 2-2z" strokeWidth="1.5" />
                </svg>
                <div className="mt-4 flex items-center justify-center space-x-2">
                  <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>

              {/* Progress Indicator */}
              <div className="flex items-center justify-center space-x-4 mb-8">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full border-2 border-[#004A8F] flex items-center justify-center bg-[#004A8F] text-white font-bold">
                    1
                  </div>
                  <div className="w-16 h-0.5 bg-gray-300"></div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-400 font-bold">
                    2
                  </div>
                  <div className="w-16 h-0.5 bg-gray-300"></div>
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-400 font-bold">
                  3
                </div>
              </div>

              {/* Text */}
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                USB-Kartenleser oder Smartphone verbinden
              </h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Es wurde kein Kartenleser erkannt. Schließen Sie einen USB-Kartenleser an oder richten Sie ein Smartphone als Kartenleser ein.
              </p>

              {/* Button */}
              <button
                onClick={handleSetupReader}
                className="bg-[#004A8F] text-white px-8 py-4 rounded font-bold hover:bg-[#003A7F] transition-colors"
              >
                Kartenleser einrichten
              </button>
            </div>
          </div>
        )}

        {/* Authenticating Step */}
        {step === 'authenticating' && (
          <div className="bg-white rounded-lg shadow-xl overflow-hidden p-12 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#004A8F] mx-auto mb-6"></div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Authentifizierung läuft...
            </h2>
            <p className="text-gray-600">
              Bitte halten Sie Ihren Ausweis an das Lesegerät und geben Sie Ihre PIN ein.
            </p>
          </div>
        )}

        {/* Success Step */}
        {step === 'success' && (
          <div className="bg-white rounded-lg shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-[#007A3D] to-green-600 p-8 text-white text-center">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10" />
              </div>
              <h1 className="text-3xl font-bold mb-2">
                Verifizierung erfolgreich!
              </h1>
              <p className="text-white/90">
                Ihr Konto wurde erfolgreich verifiziert
              </p>
            </div>

            <div className="p-12 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Glückwunsch!
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
                Ihre Identität wurde erfolgreich über BundID verifiziert. Sie können jetzt Förderanträge stellen.
              </p>

              <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8 max-w-md mx-auto">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Jetzt verfügbar:
                </h3>
                <div className="space-y-3 text-left">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">
                      Förderanträge vollständig einreichen
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">
                      Dokumente hochladen und verwalten
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">
                      Status Ihrer Anträge in Echtzeit verfolgen
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleContinue}
                className="w-full max-w-md bg-[#007A3D] text-white px-8 py-4 rounded font-bold hover:bg-[#006030] transition-colors"
              >
                <div className="flex items-center justify-center space-x-2">
                  <span>Weiter zum Portal</span>
                  <ArrowRight className="h-5 w-5" />
                </div>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
