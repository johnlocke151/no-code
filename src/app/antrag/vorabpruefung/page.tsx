'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle, AlertTriangle, FileText, Clock } from 'lucide-react'
import { useApplication, useApplicationActions } from '@/contexts/ApplicationContext'

export default function PreAssessmentPage() {
  const router = useRouter()
  const { state } = useApplication()
  const { nextStep, updateApplicationData } = useApplicationActions()
  
  const [isLoading, setIsLoading] = useState(false)
  const [assessmentResult, setAssessmentResult] = useState<'required' | 'not_required' | null>(null)

  // For this demo, we'll always show that pre-selection is required
  const checkPreAssessment = () => {
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setAssessmentResult('required')
      setIsLoading(false)
    }, 1500)
  }

  const handleContinue = () => {
    if (assessmentResult === 'required') {
      // Update application data to indicate pre-assessment completed
      updateApplicationData({
        currentStep: 'DATA_COLLECTION',
      })
      nextStep()
      router.push('/antrag/datenerfassung')
    }
  }

  const selectedProgram = state.selectedProgram

  if (!selectedProgram) {
    router.push('/fordersuche')
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              href="/antrag/start"
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Zurück</span>
            </Link>
            <div className="text-sm text-gray-600">
              Schritt 1 von 5: Vorabprüfung
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
            <span>Fortschritt</span>
            <span>20%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill" style={{ width: '20%' }}></div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Vorabprüfung Auswahlverfahren
            </h1>
            <p className="text-lg text-gray-600">
              Wir prüfen, ob für Ihr Förderprogramm ein Vorauswahlverfahren erforderlich ist.
            </p>
          </div>

          {/* Assessment Card */}
          <div className="bg-white rounded-lg shadow-sm border p-8 mb-8">
            <div className="text-center">
              {!assessmentResult && !isLoading && (
                <>
                  <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                    <FileText className="h-8 w-8 text-blue-600" />
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    Auswahlverfahren prüfen
                  </h2>
                  <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                    Für das Förderprogramm <strong>"{selectedProgram.name}"</strong> 
                    prüfen wir automatisch, ob ein Vorauswahlverfahren erforderlich ist. 
                    Dies dauert nur wenige Sekunden.
                  </p>
                  <button
                    onClick={checkPreAssessment}
                    className="btn-primary px-8 py-3 text-lg"
                  >
                    Prüfung starten
                  </button>
                </>
              )}

              {isLoading && (
                <>
                  <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    Prüfung läuft...
                  </h2>
                  <p className="text-gray-600">
                    Wir prüfen die Anforderungen für Ihr Förderprogramm.
                  </p>
                </>
              )}

              {assessmentResult === 'required' && (
                <>
                  <div className="mx-auto w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                    <AlertTriangle className="h-8 w-8 text-orange-600" />
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    Vorauswahlverfahren erforderlich
                  </h2>
                  <div className="text-left max-w-2xl mx-auto">
                    <p className="text-gray-700 mb-4">
                      Für das Förderprogramm <strong>"{selectedProgram.name}"</strong> ist 
                      ein Vorauswahlverfahren erforderlich.
                    </p>
                    
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                      <h3 className="font-semibold text-orange-900 mb-2">
                        Was bedeutet das Vorauswahlverfahren?
                      </h3>
                      <ul className="text-sm text-orange-800 space-y-1">
                        <li>• Es findet eine mehrstufige Bewertung Ihres Antrags statt</li>
                        <li>• Ihre Angaben werden anhand festgelegter Kriterien bewertet</li>
                        <li>• Das Verfahren erhöht die Chancen auf eine erfolgreiche Förderung</li>
                        <li>• Die Bearbeitung kann etwas länger dauern</li>
                      </ul>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                      <h3 className="font-semibold text-blue-900 mb-2">
                        Nächste Schritte
                      </h3>
                      <p className="text-sm text-blue-800">
                        Sie werden nun durch das Vorauswahlverfahren geleitet. Bitte füllen Sie 
                        alle Formulare sorgfältig aus, da diese für die Bewertung verwendet werden.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleContinue}
                    className="btn-primary px-8 py-3 text-lg inline-flex items-center space-x-2"
                  >
                    <span>Mit Vorauswahlverfahren starten</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </>
              )}

              {assessmentResult === 'not_required' && (
                <>
                  <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    Kein Vorauswahlverfahren erforderlich
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Für Ihr Förderprogramm ist kein Vorauswahlverfahren erforderlich. 
                    Sie können direkt mit der Antragstellung fortfahren.
                  </p>
                  <button
                    onClick={handleContinue}
                    className="btn-primary px-8 py-3 text-lg inline-flex items-center space-x-2"
                  >
                    <span>Antrag fortsetzen</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Information Boxes */}
          {assessmentResult && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Clock className="h-6 w-6 text-blue-600" />
                  <h3 className="font-semibold text-gray-900">Bearbeitungszeit</h3>
                </div>
                <p className="text-gray-700 mb-2">
                  <strong>Geschätzte Dauer:</strong> {selectedProgram.processingTime}
                </p>
                <p className="text-sm text-gray-600">
                  Die Bearbeitungszeit kann bei Vorauswahlverfahren etwas länger sein, 
                  da eine detaillierte Prüfung stattfindet.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <FileText className="h-6 w-6 text-green-600" />
                  <h3 className="font-semibold text-gray-900">Ihre Vorteile</h3>
                </div>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Höhere Erfolgsquote durch strukturierte Bewertung</li>
                  <li>• Transparente Bewertungskriterien</li>
                  <li>• Feedback zu Ihrem Antrag</li>
                  <li>• Professionelle Beratung durch Experten</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}