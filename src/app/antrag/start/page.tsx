'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, FileText, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { useApplication, useApplicationActions } from '@/contexts/ApplicationContext'
import { MOCK_FUNDING_PROGRAMS } from '@/lib/mockData'
import { FundingProgram } from '@/types/funding'

export default function ApplicationStartPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { state } = useApplication()
  const { setSelectedProgram, startApplication } = useApplicationActions()
  
  const [selectedProgram, setSelectedProgramLocal] = useState<FundingProgram | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const programId = searchParams.get('programId')
    if (programId) {
      const program = MOCK_FUNDING_PROGRAMS.find(p => p.id === programId)
      if (program) {
        setSelectedProgramLocal(program)
        setSelectedProgram(program)
      }
    }
  }, [searchParams, setSelectedProgram]) // Now with stable setSelectedProgram reference

  const handleStartApplication = async () => {
    const program = selectedProgram || state.selectedProgram
    if (!program) {
      alert('Kein Programm ausgewählt. Bitte gehen Sie zurück zur Fördersuche.')
      return
    }

    setIsLoading(true)
    
    try {
      // Start new application
      startApplication(program.id)
      
      // Add small delay to ensure state is updated
      await new Promise(resolve => setTimeout(resolve, 100))
      
      // Navigate to pre-assessment
      router.push('/antrag/vorabpruefung')
    } catch (error) {
      console.error('Error starting application:', error)
      alert('Fehler beim Starten des Antrags. Bitte versuchen Sie es erneut.')
    } finally {
      setIsLoading(false)
    }
  }

  const estimatedTime = '15-20 Minuten'
  const requiredDocuments = selectedProgram?.documents || []

  if (!selectedProgram) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="border-b bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <Link href="/fordersuche" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5" />
              <span>Zurück zur Fördersuche</span>
            </Link>
          </div>
        </header>

        <main className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <AlertCircle className="h-16 w-16 text-yellow-500 mx-auto mb-6" />
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Kein Förderprogramm ausgewählt
            </h1>
            <p className="text-gray-600 mb-8">
              Bitte wählen Sie zunächst ein Förderprogramm aus, bevor Sie einen Antrag stellen können.
            </p>
            <Link href="/fordersuche" className="btn-primary">
              Zur Fördersuche
            </Link>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              href={selectedProgram.detailsUrl}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Zurück zu Programmdetails</span>
            </Link>
            <div className="text-sm text-gray-600">
              Antragstellung für: <span className="font-medium">{selectedProgram.name}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Antrag starten
            </h1>
            <p className="text-lg text-gray-600">
              Sie sind dabei, einen Antrag für das Förderprogramm 
              <span className="font-semibold text-gray-900"> "{selectedProgram.name}" </span>
              zu stellen.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Program Summary */}
              <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Gewähltes Förderprogramm
                </h2>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {selectedProgram.name}
                    </h3>
                    <p className="text-gray-600 mb-3">
                      {selectedProgram.shortDescription}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>
                        {selectedProgram.amount.min.toLocaleString("de-DE")} - {selectedProgram.amount.max.toLocaleString("de-DE")} €
                      </span>
                      <span>•</span>
                      <span>{selectedProgram.type}</span>
                      <span>•</span>
                      <span>{selectedProgram.processingTime}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Process Overview */}
              <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Antragsprozess im Überblick
                </h2>
                <div className="space-y-4">
                  {[
                    {
                      step: 1,
                      title: 'Vorabprüfung',
                      description: 'Prüfung der Antragsvoraussetzungen',
                      time: '2 Min.'
                    },
                    {
                      step: 2,
                      title: 'Datenerfassung',
                      description: 'Persönliche Daten, Qualifikation, Vorhaben und Finanzplanung',
                      time: '10-15 Min.'
                    },
                    {
                      step: 3,
                      title: 'Zusammenfassung',
                      description: 'Überprüfung und Bearbeitung aller eingegebenen Daten',
                      time: '3 Min.'
                    },
                    {
                      step: 4,
                      title: 'Unterlagen hochladen',
                      description: 'Upload der erforderlichen Dokumente',
                      time: '5 Min.'
                    },
                    {
                      step: 5,
                      title: 'Antrag einreichen',
                      description: 'Finale Einreichung und Bestätigung',
                      time: '1 Min.'
                    }
                  ].map((step) => (
                    <div key={step.step} className="flex items-center space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center text-sm font-semibold">
                        {step.step}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">
                          {step.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {step.description}
                        </p>
                      </div>
                      <div className="flex-shrink-0 text-sm text-gray-500">
                        {step.time}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Important Information */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-6 w-6 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-blue-900 mb-2">
                      Wichtige Hinweise
                    </h3>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Stellen Sie sicher, dass alle erforderlichen Unterlagen verfügbar sind</li>
                      <li>• Der Antrag wird automatisch gespeichert und kann später fortgesetzt werden</li>
                      <li>• Nach der Einreichung erhalten Sie eine Bestätigungs-E-Mail</li>
                      <li>• Die Bearbeitung dauert in der Regel {selectedProgram.processingTime}</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Start Button */}
              <div className="flex justify-center">
                <button
                  onClick={handleStartApplication}
                  disabled={isLoading}
                  className="btn-primary px-8 py-3 text-lg inline-flex items-center space-x-3"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Wird gestartet...</span>
                    </>
                  ) : (
                    <>
                      <span>Antrag jetzt starten</span>
                      <ArrowRight className="h-5 w-5" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Time Estimate */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Clock className="h-6 w-6 text-green-600" />
                  <h3 className="font-semibold text-gray-900">Zeitaufwand</h3>
                </div>
                <p className="text-2xl font-bold text-green-600 mb-2">
                  {estimatedTime}
                </p>
                <p className="text-sm text-gray-600">
                  Geschätzte Bearbeitungszeit für den kompletten Antrag
                </p>
              </div>

              {/* Required Documents */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Benötigte Unterlagen
                </h3>
                <div className="space-y-2">
                  {requiredDocuments.slice(0, 5).map((doc, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{doc}</span>
                    </div>
                  ))}
                  {requiredDocuments.length > 5 && (
                    <p className="text-sm text-gray-500 mt-2">
                      + {requiredDocuments.length - 5} weitere Dokumente
                    </p>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-4">
                  Diese Unterlagen werden in Schritt 4 hochgeladen
                </p>
              </div>

              {/* Support */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Benötigen Sie Hilfe?
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Unser Support-Team steht Ihnen bei Fragen zur Verfügung.
                </p>
                <div className="space-y-2">
                  <a 
                    href="tel:0391-56789-123"
                    className="block text-sm text-blue-600 hover:text-blue-800"
                  >
                    📞 0391 56789-123
                  </a>
                  <a 
                    href="mailto:support@demo-investitionsbank.de"
                    className="block text-sm text-blue-600 hover:text-blue-800"
                  >
                    ✉️ support@demo-investitionsbank.de
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}