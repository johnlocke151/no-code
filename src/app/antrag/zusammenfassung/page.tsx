'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Edit, ChevronDown, ChevronRight, CheckCircle, AlertTriangle } from 'lucide-react'
import { useApplication, useApplicationActions } from '@/contexts/ApplicationContext'
import { useAuth } from '@/contexts/AuthContext'
import { getUserPermissions } from '@/types/user'
import { StepNavigation } from '@/components/ui/ProgressIndicator'
import { VerificationBanner } from '@/components/ui/VerificationBanner'
import { VerificationModal } from '@/components/ui/VerificationModal'

export default function SummaryPage() {
  const router = useRouter()
  const { state } = useApplication()
  const { nextStep, previousStep } = useApplicationActions()
  const { state: authState } = useAuth()

  const [isLoading, setIsLoading] = useState(false)
  const [showVerificationModal, setShowVerificationModal] = useState(false)
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    fraud: true,
    product: true,
    personal: true,
    qualification: true,
    project: true,
    financial: true,
    declaration: true,
  })

  const handlePrevious = () => {
    previousStep()
    router.push('/antrag/datenerfassung')
  }

  const handleNext = () => {
    // Check if user is verified before allowing document upload
    if (authState.user) {
      const permissions = getUserPermissions(authState.user.verificationStatus)
      if (!permissions.canUploadDocuments) {
        setShowVerificationModal(true)
        return
      }
    }

    setIsLoading(true)
    try {
      nextStep()
      router.push('/antrag/dokumente')
    } catch (error) {
      console.error('Error proceeding to documents:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handleEditSection = (section: string) => {
    // Navigate back to data collection with specific section focus
    router.push(`/antrag/datenerfassung#${section}`)
  }

  if (!state.selectedProgram || !state.currentApplication) {
    router.push('/fordersuche')
    return null
  }

  const application = state.currentApplication
  const program = state.selectedProgram

  // Check completeness of sections
  const isComplete = {
    fraud: application.subsidyFraudAcknowledged,
    product: application.productDetailsAcknowledged,
    personal: application.personalData?.firstName && application.personalData?.lastName && application.personalData?.contact?.email,
    qualification: application.qualification?.qualificationLevel && application.qualification?.monthlyGrossIncome,
    project: application.project?.projectName && application.project?.motivation,
    financial: application.financialPlan?.expenses?.total && application.financialPlan?.financing?.total,
    declaration: application.applicantDeclaration,
  }

  const allComplete = Object.values(isComplete).every(Boolean)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              href="/antrag/datenerfassung"
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Zurück zur Datenerfassung</span>
            </Link>
            <div className="text-sm text-gray-600">
              Schritt 3 von 5: Zusammenfassung
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
            <span>Fortschritt</span>
            <span>60%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill" style={{ width: '60%' }}></div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Zusammenfassung Ihres Antrags
            </h1>
            <p className="text-lg text-gray-600">
              Überprüfen Sie alle Ihre Angaben sorgfältig. Sie können jeden Abschnitt bearbeiten,
              bevor Sie mit dem Upload der Dokumente fortfahren.
            </p>
          </div>

          {/* Verification Banner */}
          {authState.user && !authState.isAnonymous && (
            <VerificationBanner programId={state.selectedProgram?.id} />
          )}

          {/* Program Summary */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Gewähltes Förderprogramm
            </h2>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">{program.name}</h3>
                <p className="text-gray-600">{program.provider}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500 mt-2">
                  <span>{program.type}</span>
                  <span>•</span>
                  <span>{program.amount.min.toLocaleString("de-DE")} - {program.amount.max.toLocaleString("de-DE")} €</span>
                </div>
              </div>
            </div>
          </div>

          {/* Completeness Check */}
          {!allComplete && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-yellow-900">Unvollständige Angaben</h3>
                  <p className="text-sm text-yellow-800 mt-1">
                    Bitte vervollständigen Sie alle erforderlichen Angaben, bevor Sie fortfahren können.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Summary Sections */}
          <div className="space-y-4">
            {/* Section 1: Belehrung Subventionsbetrug */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleSection('fraud')}
                    className="flex items-center space-x-2 text-left"
                  >
                    {expandedSections.fraud ? (
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    )}
                    <h3 className="font-semibold text-gray-900">1. Belehrung Subventionsbetrug</h3>
                  </button>
                  {isComplete.fraud ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  )}
                </div>
                <button
                  onClick={() => handleEditSection('fraud')}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm"
                >
                  <Edit className="h-4 w-4" />
                  <span>Bearbeiten</span>
                </button>
              </div>
              {expandedSections.fraud && (
                <div className="p-4">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className={`h-4 w-4 ${isComplete.fraud ? 'text-green-600' : 'text-gray-400'}`} />
                    <span className={`text-sm ${isComplete.fraud ? 'text-green-900' : 'text-gray-600'}`}>
                      {isComplete.fraud ? 'Belehrung bestätigt' : 'Belehrung noch nicht bestätigt'}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Section 2: Produktdetails */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleSection('product')}
                    className="flex items-center space-x-2 text-left"
                  >
                    {expandedSections.product ? (
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    )}
                    <h3 className="font-semibold text-gray-900">2. Produktdetails</h3>
                  </button>
                  {isComplete.product ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  )}
                </div>
                <button
                  onClick={() => handleEditSection('product')}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm"
                >
                  <Edit className="h-4 w-4" />
                  <span>Bearbeiten</span>
                </button>
              </div>
              {expandedSections.product && (
                <div className="p-4">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className={`h-4 w-4 ${isComplete.product ? 'text-green-600' : 'text-gray-400'}`} />
                    <span className={`text-sm ${isComplete.product ? 'text-green-900' : 'text-gray-600'}`}>
                      {isComplete.product ? 'Produktdetails bestätigt' : 'Produktdetails noch nicht bestätigt'}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Section 3: Persönliche Daten */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleSection('personal')}
                    className="flex items-center space-x-2 text-left"
                  >
                    {expandedSections.personal ? (
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    )}
                    <h3 className="font-semibold text-gray-900">3. Persönliche Daten</h3>
                  </button>
                  {isComplete.personal ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  )}
                </div>
                <button
                  onClick={() => handleEditSection('personal')}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm"
                >
                  <Edit className="h-4 w-4" />
                  <span>Bearbeiten</span>
                </button>
              </div>
              {expandedSections.personal && application.personalData && (
                <div className="p-4 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Name:</span>
                      <span className="ml-2 text-gray-900">
                        {application.personalData.salutation} {application.personalData.title} {application.personalData.firstName} {application.personalData.lastName}
                      </span>
                    </div>
                    {application.personalData.address && (
                      <div>
                        <span className="font-medium text-gray-700">Adresse:</span>
                        <span className="ml-2 text-gray-900">
                          {application.personalData.address.street} {application.personalData.address.houseNumber}, {application.personalData.address.postalCode} {application.personalData.address.city}
                        </span>
                      </div>
                    )}
                    {application.personalData.contact && (
                      <>
                        <div>
                          <span className="font-medium text-gray-700">E-Mail:</span>
                          <span className="ml-2 text-gray-900">{application.personalData.contact.email}</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Telefon:</span>
                          <span className="ml-2 text-gray-900">{application.personalData.contact.phone}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Section 4: Qualifikation */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleSection('qualification')}
                    className="flex items-center space-x-2 text-left"
                  >
                    {expandedSections.qualification ? (
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    )}
                    <h3 className="font-semibold text-gray-900">4. Qualifikation</h3>
                  </button>
                  {isComplete.qualification ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  )}
                </div>
                <button
                  onClick={() => handleEditSection('qualification')}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm"
                >
                  <Edit className="h-4 w-4" />
                  <span>Bearbeiten</span>
                </button>
              </div>
              {expandedSections.qualification && application.qualification && (
                <div className="p-4 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Qualifikationsstufe:</span>
                      <span className="ml-2 text-gray-900">{application.qualification.qualificationLevel}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Monatl. Bruttoeinkommen:</span>
                      <span className="ml-2 text-gray-900">{application.qualification.monthlyGrossIncome?.toLocaleString("de-DE")} €</span>
                    </div>
                    {application.qualification.employmentStatus && (
                      <div className="md:col-span-2">
                        <span className="font-medium text-gray-700">Beschäftigungsstatus:</span>
                        <span className="ml-2 text-gray-900">{application.qualification.employmentStatus.join(', ')}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Section 5: Vorhaben */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleSection('project')}
                    className="flex items-center space-x-2 text-left"
                  >
                    {expandedSections.project ? (
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    )}
                    <h3 className="font-semibold text-gray-900">5. Vorhaben</h3>
                  </button>
                  {isComplete.project ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  )}
                </div>
                <button
                  onClick={() => handleEditSection('project')}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm"
                >
                  <Edit className="h-4 w-4" />
                  <span>Bearbeiten</span>
                </button>
              </div>
              {expandedSections.project && application.project && (
                <div className="p-4 space-y-3">
                  <div>
                    <span className="font-medium text-gray-700">Projektname:</span>
                    <span className="ml-2 text-gray-900">{application.project.projectName}</span>
                  </div>
                  {application.project.motivation && (
                    <div>
                      <span className="font-medium text-gray-700">Motivation:</span>
                      <p className="mt-1 text-gray-900">{application.project.motivation}</p>
                    </div>
                  )}
                  {application.project.implementationPeriod && (
                    <div>
                      <span className="font-medium text-gray-700">Durchführungszeitraum:</span>
                      <span className="ml-2 text-gray-900">
                        {application.project.implementationPeriod.startDate} bis {application.project.implementationPeriod.endDate}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Section 6: Finanzierungsplan */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleSection('financial')}
                    className="flex items-center space-x-2 text-left"
                  >
                    {expandedSections.financial ? (
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    )}
                    <h3 className="font-semibold text-gray-900">6. Finanzierungsplan</h3>
                  </button>
                  {isComplete.financial ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  )}
                </div>
                <button
                  onClick={() => handleEditSection('financial')}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm"
                >
                  <Edit className="h-4 w-4" />
                  <span>Bearbeiten</span>
                </button>
              </div>
              {expandedSections.financial && application.financialPlan && (
                <div className="p-4 space-y-4">
                  {application.financialPlan.expenses && (
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">Ausgaben</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <span>Teilnahmegebühr:</span>
                        <span className="text-right">{application.financialPlan.expenses.participationFee?.toLocaleString("de-DE")} €</span>
                        <span>Fahrtkosten:</span>
                        <span className="text-right">{application.financialPlan.expenses.travelCosts?.toLocaleString("de-DE")} €</span>
                        <span className="font-semibold border-t pt-1">Gesamt:</span>
                        <span className="text-right font-semibold border-t pt-1">{application.financialPlan.expenses.total?.toLocaleString("de-DE")} €</span>
                      </div>
                    </div>
                  )}
                  {application.financialPlan.financing && (
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">Finanzierung</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <span>Eigenmittel:</span>
                        <span className="text-right">{application.financialPlan.financing.ownContribution?.toLocaleString("de-DE")} €</span>
                        <span>Beantragte Förderung:</span>
                        <span className="text-right">{application.financialPlan.financing.requestedGrant?.toLocaleString("de-DE")} €</span>
                        <span className="font-semibold border-t pt-1">Gesamt:</span>
                        <span className="text-right font-semibold border-t pt-1">{application.financialPlan.financing.total?.toLocaleString("de-DE")} €</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Section 7: Erklärung des Antragsstellers */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleSection('declaration')}
                    className="flex items-center space-x-2 text-left"
                  >
                    {expandedSections.declaration ? (
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    )}
                    <h3 className="font-semibold text-gray-900">7. Erklärung des Antragsstellers</h3>
                  </button>
                  {isComplete.declaration ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  )}
                </div>
                <button
                  onClick={() => handleEditSection('declaration')}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm"
                >
                  <Edit className="h-4 w-4" />
                  <span>Bearbeiten</span>
                </button>
              </div>
              {expandedSections.declaration && (
                <div className="p-4">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className={`h-4 w-4 ${isComplete.declaration ? 'text-green-600' : 'text-gray-400'}`} />
                    <span className={`text-sm ${isComplete.declaration ? 'text-green-900' : 'text-gray-600'}`}>
                      {isComplete.declaration ? 'Erklärung bestätigt' : 'Erklärung noch nicht bestätigt'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8">
            <StepNavigation
              currentStep={3}
              totalSteps={5}
              onPrevious={handlePrevious}
              onNext={handleNext}
              canGoNext={allComplete}
              isLoading={isLoading}
              nextButtonText="Weiter zu Dokumenten"
            />
          </div>
        </div>
      </main>

      {/* Verification Modal */}
      <VerificationModal
        isOpen={showVerificationModal}
        onClose={() => setShowVerificationModal(false)}
        action="upload"
        programId={state.selectedProgram?.id}
      />
    </div>
  )
}