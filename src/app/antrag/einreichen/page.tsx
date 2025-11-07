'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  ArrowLeft, 
  CheckCircle, 
  AlertCircle, 
  FileText, 
  User, 
  Briefcase, 
  CreditCard,
  Calendar,
  Send,
  Download,
  ExternalLink
} from 'lucide-react'
import { useApplication, useApplicationActions } from '@/contexts/ApplicationContext'
import { useAuth } from '@/contexts/AuthContext'

export default function SubmissionPage() {
  const router = useRouter()
  const { state } = useApplication()
  const { state: authState } = useAuth()
  const { previousStep, submitApplication, completeApplication } = useApplicationActions()
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submissionId, setSubmissionId] = useState<string | null>(null)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [acceptedDataProcessing, setAcceptedDataProcessing] = useState(false)

  useEffect(() => {
    // Check if application is already submitted
    if (state.currentApplication?.status === 'SUBMITTED') {
      setIsSubmitted(true)
      setSubmissionId(state.currentApplication.submissionId || null)
    }
  }, [state.currentApplication])

  const handlePrevious = () => {
    previousStep()
    router.push('/antrag/dokumente')
  }

  const handleSubmit = async () => {
    if (!acceptedTerms || !acceptedDataProcessing) {
      alert('Bitte bestätigen Sie alle erforderlichen Zustimmungen.')
      return
    }

    setIsSubmitting(true)
    try {
      // Simulate submission process
      const applicationId = `APP-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
      
      await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate network delay
      
      // Update application status
      submitApplication(applicationId)
      completeApplication()
      
      setSubmissionId(applicationId)
      setIsSubmitted(true)
    } catch (error) {
      console.error('Error submitting application:', error)
      alert('Fehler beim Einreichen des Antrags. Bitte versuchen Sie es erneut.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDownloadPDF = () => {
    // Simulate PDF download
    alert('PDF-Download würde hier starten. (Demo-Modus)')
  }

  const handleGoToPortal = () => {
    router.push('/portal')
  }

  if (!state.selectedProgram || !state.currentApplication) {
    router.push('/fordersuche')
    return null
  }

  // Check completeness
  const personalDataComplete = state.currentApplication.personalData?.firstName && 
    state.currentApplication.personalData?.lastName &&
    state.currentApplication.personalData?.email &&
    state.currentApplication.personalData?.phone

  const qualificationComplete = state.currentApplication.qualification?.employmentStatus?.length > 0

  const projectComplete = state.currentApplication.project?.projectName &&
    state.currentApplication.project?.motivation

  const financialComplete = state.currentApplication.financialPlan?.expenses?.total &&
    state.currentApplication.financialPlan?.financing?.requestedGrant

  const documentsComplete = state.currentApplication.documents && 
    state.currentApplication.documents.length > 0

  const allSectionsComplete = personalDataComplete && qualificationComplete && 
    projectComplete && financialComplete && documentsComplete

  // If already submitted, show confirmation
  if (isSubmitted && submissionId) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="border-b bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-6 w-6 text-green-600" />
                <span className="font-semibold text-gray-900">Antrag erfolgreich eingereicht</span>
              </div>
              <div className="text-sm text-gray-600">
                Antragsnummer: <span className="font-mono font-semibold">{submissionId}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto">
            {/* Success Message */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center mb-8">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-green-900 mb-4">
                Ihr Antrag wurde erfolgreich eingereicht!
              </h1>
              <p className="text-green-800 mb-6">
                Vielen Dank für Ihren Förderantrag. Wir haben Ihre Unterlagen erhalten und werden 
                diese zeitnah bearbeiten. Sie erhalten eine Bestätigungs-E-Mail an{' '}
                <strong>{state.currentApplication.personalData?.email}</strong>.
              </p>
              <div className="bg-white rounded-lg p-4 border border-green-300">
                <p className="text-sm text-gray-600 mb-2">Ihre Antragsnummer:</p>
                <p className="text-2xl font-mono font-bold text-gray-900">{submissionId}</p>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Wie geht es weiter?</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                    1
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Bestätigungs-E-Mail</h3>
                    <p className="text-sm text-gray-600">
                      Sie erhalten innerhalb der nächsten Stunde eine E-Mail mit der Bestätigung Ihres Antrags.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                    2
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Bearbeitung</h3>
                    <p className="text-sm text-gray-600">
                      Ihr Antrag wird bearbeitet. Die Bearbeitungszeit beträgt in der Regel{' '}
                      {state.selectedProgram.processingTime}.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                    3
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Bewilligungsbescheid</h3>
                    <p className="text-sm text-gray-600">
                      Sie erhalten den Bewilligungsbescheid per Post und E-Mail.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <button
                onClick={handleDownloadPDF}
                className="btn-secondary flex items-center justify-center space-x-2"
              >
                <Download className="h-5 w-5" />
                <span>Antrag als PDF herunterladen</span>
              </button>
              <button
                onClick={handleGoToPortal}
                className="btn-primary flex items-center justify-center space-x-2"
              >
                <ExternalLink className="h-5 w-5" />
                <span>Zum Kundenportal</span>
              </button>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Bei Fragen kontaktieren Sie uns</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Telefon:</p>
                  <a href="tel:0391-56789-123" className="text-blue-600 hover:text-blue-800">
                    0391 56789-123
                  </a>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">E-Mail:</p>
                  <a href="mailto:support@ib-sachsen-anhalt.de" className="text-blue-600 hover:text-blue-800">
                    support@ib-sachsen-anhalt.de
                  </a>
                </div>
              </div>
            </div>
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
              href="/antrag/dokumente"
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Zurück zu Dokumenten</span>
            </Link>
            <div className="text-sm text-gray-600">
              Schritt 5 von 5: Antrag einreichen
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
            <span>Fortschritt</span>
            <span>100%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill" style={{ width: '100%' }}></div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Antrag einreichen
            </h1>
            <p className="text-lg text-gray-600">
              Überprüfen Sie alle Angaben ein letztes Mal und reichen Sie Ihren Antrag ein.
            </p>
          </div>

          {/* Authentication Notice for Non-Registered Users */}
          {!authState.isAuthenticated && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-6 w-6 text-yellow-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-yellow-900 mb-2">Authentifizierung erforderlich</h3>
                  <p className="text-yellow-800 mb-4">
                    Für die Einreichung Ihres Antrags ist eine Authentifizierung erforderlich. 
                    Sie können sich registrieren oder die BundID-Verifikation nutzen.
                  </p>
                  <div className="flex space-x-3">
                    <Link href="/portal" className="btn-secondary text-sm">
                      Jetzt registrieren
                    </Link>
                    <button className="btn-outline text-sm">
                      Mit BundID authentifizieren
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Application Summary */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Antragszusammenfassung</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Program Information */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Förderprogramm</h3>
                  <p className="text-gray-700">{state.selectedProgram.name}</p>
                  <p className="text-sm text-gray-600">{state.selectedProgram.shortDescription}</p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Antragsteller</h3>
                  {personalDataComplete ? (
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-gray-700">
                        {state.currentApplication.personalData?.firstName} {state.currentApplication.personalData?.lastName}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                      <span className="text-red-700">Unvollständig</span>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Weiterbildung</h3>
                  {projectComplete ? (
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-gray-700">{state.currentApplication.project?.projectName}</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                      <span className="text-red-700">Unvollständig</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Financial Information */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Finanzierung</h3>
                  {financialComplete ? (
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Gesamtkosten:</span>
                        <span className="font-medium">{state.currentApplication.financialPlan?.expenses?.total?.toLocaleString("de-DE")} €</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Beantragte Förderung:</span>
                        <span className="font-medium text-green-600">{state.currentApplication.financialPlan?.financing?.requestedGrant?.toLocaleString("de-DE")} €</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                      <span className="text-red-700">Unvollständig</span>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Dokumente</h3>
                  {documentsComplete ? (
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-gray-700">{state.currentApplication.documents?.length} Dokumente hochgeladen</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                      <span className="text-red-700">Keine Dokumente hochgeladen</span>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Antragsdatum</h3>
                  <p className="text-gray-700">{new Date().toLocaleDateString('de-DE')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Completeness Check */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Vollständigkeitsprüfung</h2>
            
            <div className="space-y-3">
              {[
                { name: 'Persönliche Daten', complete: personalDataComplete, icon: User },
                { name: 'Qualifikation', complete: qualificationComplete, icon: Briefcase },
                { name: 'Projektdaten', complete: projectComplete, icon: FileText },
                { name: 'Finanzplanung', complete: financialComplete, icon: CreditCard },
                { name: 'Dokumente', complete: documentsComplete, icon: FileText },
              ].map((section, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <section.icon className="h-5 w-5 text-gray-600" />
                    <span className="font-medium text-gray-900">{section.name}</span>
                  </div>
                  {section.complete ? (
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm text-green-900">Vollständig</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="h-5 w-5 text-red-600" />
                      <span className="text-sm text-red-900">Unvollständig</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!allSectionsComplete && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="h-5 w-5 text-red-600" />
                  <span className="text-sm text-red-800 font-medium">
                    Bitte vervollständigen Sie alle Abschnitte vor der Einreichung.
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Terms and Conditions */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Zustimmung und Erklärungen</h2>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="terms"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="terms" className="text-sm text-gray-700">
                  Ich bestätige, dass alle Angaben wahrheitsgemäß und vollständig sind. Mir ist bekannt, 
                  dass falsche oder unvollständige Angaben zum Widerruf der Förderung führen können.
                  <Link href="#" className="text-blue-600 hover:text-blue-800 underline ml-1">
                    Allgemeine Geschäftsbedingungen
                  </Link>
                </label>
              </div>
              
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="dataProcessing"
                  checked={acceptedDataProcessing}
                  onChange={(e) => setAcceptedDataProcessing(e.target.checked)}
                  className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="dataProcessing" className="text-sm text-gray-700">
                  Ich willige in die Verarbeitung meiner personenbezogenen Daten gemäß 
                  <Link href="#" className="text-blue-600 hover:text-blue-800 underline ml-1">
                    Datenschutzerklärung
                  </Link>
                  {' '}ein.
                </label>
              </div>
            </div>
          </div>

          {/* Submission Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <button
              onClick={handlePrevious}
              className="btn-secondary flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Zurück</span>
            </button>

            <button
              onClick={handleSubmit}
              disabled={!allSectionsComplete || !acceptedTerms || !acceptedDataProcessing || isSubmitting || !authState.isAuthenticated}
              className="btn-primary px-8 py-3 flex items-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Wird eingereicht...</span>
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  <span>Antrag jetzt einreichen</span>
                </>
              )}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}