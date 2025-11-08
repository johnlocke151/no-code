'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save, X, ChevronDown, ChevronUp, Plus, Building2, User, ExternalLink, CreditCard, CheckCircle, Smartphone, Eye, EyeOff, Loader2, CheckCircle2 } from 'lucide-react'
import { useApplication, useApplicationActions } from '@/contexts/ApplicationContext'
import { MOCK_FUNDING_PROGRAMS } from '@/lib/mockData'
import { FundingProgram } from '@/types/funding'
import { fetchCompanyData, type CompanyData } from '@/lib/mockCompanyData'

export default function ApplicationStartPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { state } = useApplication()
  const { setSelectedProgram } = useApplicationActions()

  const [selectedProgramLocal, setSelectedProgramLocal] = useState<FundingProgram | null>(null)
  const [selectedApplicant, setSelectedApplicant] = useState<string | null>(null)
  const [activeSection, setActiveSection] = useState('antragsteller-auswaehlen')
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({})
  const [showAddEntity, setShowAddEntity] = useState(false)
  const [selectedEntityType, setSelectedEntityType] = useState<'company' | 'public_body' | 'third_person' | null>(null)

  // BundID Authentication Modal states (for third person only)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authStep, setAuthStep] = useState<1 | 2 | 3>(1)

  // Company/Public Body ELSTER verification states
  const [selectedLoginMethod, setSelectedLoginMethod] = useState('certificate')
  const [showPassword, setShowPassword] = useState(false)
  const [certificateFile, setCertificateFile] = useState<File | null>(null)
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [companyData, setCompanyData] = useState<any>(null)
  const [loginError, setLoginError] = useState('')

  // Mock applicants - in real app, fetch from context/API
  const applicants = [
    { id: '1', name: 'Alexander Bauer', type: 'Privatperson', initials: 'AB' },
    { id: '2', name: 'Tech Innovation GmbH', type: 'Unternehmen', initials: 'TI' },
    { id: '3', name: 'Grüne Energie AG', type: 'Unternehmen', initials: 'GE' }
  ]

  useEffect(() => {
    const programId = searchParams.get('programId') || searchParams.get('program')
    if (programId) {
      const program = MOCK_FUNDING_PROGRAMS.find(p => p.id === programId)
      if (program) {
        setSelectedProgramLocal(program)
        setSelectedProgram(program)
      }
    }
  }, [searchParams, setSelectedProgram])

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handleSave = () => {
    alert('Fortschritt gespeichert')
  }

  // For third person - BundID modal
  const handleStartAuth = () => {
    setShowAuthModal(true)
    setAuthStep(1)
  }

  const handleProceedAuth = () => {
    setAuthStep(2)

    // Simulate authentication
    setTimeout(() => {
      setAuthStep(3)

      // After success, close modal and reset
      setTimeout(() => {
        setShowAuthModal(false)
        setShowAddEntity(false)
        setSelectedEntityType(null)
        setAuthStep(1)

        // In real app, would add the new applicant
        alert('Antragsteller erfolgreich hinzugefügt!')
      }, 2000)
    }, 3000)
  }

  const handleCloseAuthModal = () => {
    setShowAuthModal(false)
    setAuthStep(1)
  }

  // For company/public body - ELSTER login
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.name.endsWith('.pfx')) {
      setCertificateFile(file)
      setLoginError('')
    } else if (file) {
      setLoginError('Bitte wählen Sie eine .pfx Datei aus.')
    }
  }

  const handleLogin = async () => {
    setLoginError('')
    if (!certificateFile) {
      setLoginError('Bitte wählen Sie eine Zertifikatsdatei aus.')
      return
    }
    if (password.length < 8) {
      setLoginError('Das Passwort muss mindestens 8 Zeichen lang sein.')
      return
    }
    setIsLoading(true)
    try {
      const data = await fetchCompanyData(certificateFile, password)
      setCompanyData(data)
    } catch (error) {
      setLoginError('Login fehlgeschlagen. Bitte überprüfen Sie Ihre Daten.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateApplicant = () => {
    const newApplicant = {
      id: Date.now().toString(),
      name: companyData?.name || 'Neues Unternehmen',
      type: 'Unternehmen',
      initials: companyData?.name?.substring(0, 2).toUpperCase() || 'NU'
    }

    alert(`Antragsteller "${newApplicant.name}" wurde hinzugefügt`)

    // Reset add entity flow
    setShowAddEntity(false)
    setSelectedEntityType(null)
    setCompanyData(null)
    setCertificateFile(null)
    setPassword('')

    // Select the new applicant
    setSelectedApplicant(newApplicant.id)
  }

  const programName = selectedProgramLocal?.name || state.selectedProgram?.name || 'Förderprogramm'

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Header */}
      <header className="bg-white border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Left side */}
            <Link
              href="/portal/dashboard"
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm font-medium">Zurück zum Kundenportal</span>
            </Link>

            {/* Center - Program name */}
            <div className="absolute left-1/2 -translate-x-1/2">
              <h1 className="text-lg font-semibold text-gray-900">{programName}</h1>
            </div>

            {/* Right side */}
            <button
              onClick={handleSave}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              Speichern
            </button>
          </div>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#004A8F] rounded-full transition-all duration-300" style={{ width: '10%' }}></div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar Navigation */}
        <aside className="w-80 bg-white border-r flex-shrink-0 overflow-y-auto">
          <div className="p-6">
            {/* Program Info */}
            <div className="mb-6 pb-6 border-b">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-[#004A8F] rounded flex items-center justify-center">
                  <span className="text-white font-bold text-sm">F</span>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Förderprogramm</div>
                  <div className="text-sm font-semibold text-gray-900">{programName}</div>
                </div>
              </div>
            </div>

            {/* Navigation Sections */}
            <nav className="space-y-0">
              <button
                onClick={() => {
                  setActiveSection('antragsteller-auswaehlen')
                  setShowAddEntity(false)
                  setSelectedEntityType(null)
                  setShowAuthModal(false)
                  setAuthStep(1)
                }}
                className={`w-full text-left px-4 py-3 transition-colors text-sm border-b border-gray-200 ${
                  activeSection === 'antragsteller-auswaehlen'
                    ? 'bg-gray-50 font-semibold text-gray-900'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Antragsteller auswählen
              </button>

              <button
                onClick={() => setActiveSection('informationen')}
                className={`w-full text-left px-4 py-3 transition-colors text-sm border-b border-gray-200 ${
                  activeSection === 'informationen'
                    ? 'bg-gray-50 font-semibold text-gray-900'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Informationen
              </button>

              <button
                onClick={() => setActiveSection('antragsteller')}
                className={`w-full text-left px-4 py-3 transition-colors text-sm border-b border-gray-200 ${
                  activeSection === 'antragsteller'
                    ? 'bg-gray-50 font-semibold text-gray-900'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Daten zum Antragsteller
              </button>

              <button
                onClick={() => setActiveSection('foerderung')}
                className={`w-full text-left px-4 py-3 transition-colors text-sm border-b border-gray-200 ${
                  activeSection === 'foerderung'
                    ? 'bg-gray-50 font-semibold text-gray-900'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Bereits erhaltene Förderung
              </button>

              <button
                onClick={() => setActiveSection('vorhaben')}
                className={`w-full text-left px-4 py-3 transition-colors text-sm border-b border-gray-200 ${
                  activeSection === 'vorhaben'
                    ? 'bg-gray-50 font-semibold text-gray-900'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Angaben zum Vorhaben
              </button>

              <button
                onClick={() => setActiveSection('konzept')}
                className={`w-full text-left px-4 py-3 transition-colors text-sm border-b border-gray-200 ${
                  activeSection === 'konzept'
                    ? 'bg-gray-50 font-semibold text-gray-900'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Konzept zur Projektumsetzung
              </button>

              <button
                onClick={() => toggleSection('aufschluesselung')}
                className={`w-full text-left px-4 py-3 transition-colors text-sm border-b border-gray-200 hover:bg-gray-50 flex items-center justify-between ${
                  activeSection === 'aufschluesselung' ? 'bg-gray-50 font-semibold text-gray-900' : 'text-gray-700'
                }`}
              >
                <span>Aufschlüsselung der Ausgaben</span>
                {expandedSections['aufschluesselung'] ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              <button
                onClick={() => setActiveSection('meilensteinplan')}
                className={`w-full text-left px-4 py-3 transition-colors text-sm border-b border-gray-200 ${
                  activeSection === 'meilensteinplan'
                    ? 'bg-gray-50 font-semibold text-gray-900'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Meilensteinplan
              </button>

              <button
                onClick={() => setActiveSection('dokumente')}
                className={`w-full text-left px-4 py-3 transition-colors text-sm border-b border-gray-200 ${
                  activeSection === 'dokumente'
                    ? 'bg-gray-50 font-semibold text-gray-900'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Dokumente
              </button>

              <button
                onClick={() => setActiveSection('vollmacht')}
                className={`w-full text-left px-4 py-3 transition-colors text-sm border-b border-gray-200 ${
                  activeSection === 'vollmacht'
                    ? 'bg-gray-50 font-semibold text-gray-900'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Vollmacht
              </button>

              <button
                onClick={() => setActiveSection('erklaerung')}
                className={`w-full text-left px-4 py-3 transition-colors text-sm border-b border-gray-200 ${
                  activeSection === 'erklaerung'
                    ? 'bg-gray-50 font-semibold text-gray-900'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Erklärung
              </button>

              <button
                onClick={() => setActiveSection('zusammenfassung')}
                className={`w-full text-left px-4 py-3 transition-colors text-sm ${
                  activeSection === 'zusammenfassung'
                    ? 'bg-gray-50 font-semibold text-gray-900'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Zusammenfassung
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-5xl mx-auto px-8 py-8">
            {/* Content based on active section */}
            {activeSection === 'antragsteller-auswaehlen' && (
              <div>
                {!showAddEntity && (
                  <>
                    <div className="text-center mb-8">
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
                        • Schritt 1: Antragsteller auswählen
                      </span>
                      <h1 className="text-3xl font-bold text-gray-900 mb-4">
                        Für wen möchtest du den Antrag stellen?
                      </h1>
                      <p className="text-gray-600">
                        Wähle einen bestehenden Antragsteller aus oder füge einen neuen hinzu.
                      </p>
                    </div>

                    {/* Applicant Selection Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 max-w-4xl mx-auto">
                      {applicants.map((applicant) => (
                        <button
                          key={applicant.id}
                          onClick={() => setSelectedApplicant(applicant.id)}
                          className={`bg-white rounded-lg border-2 p-4 hover:shadow-lg transition-all text-center group ${
                            selectedApplicant === applicant.id
                              ? 'border-blue-600 shadow-md'
                              : 'border-gray-200 hover:border-blue-300'
                          }`}
                        >
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform ${
                            selectedApplicant === applicant.id
                              ? 'bg-gradient-to-br from-blue-600 to-blue-700'
                              : 'bg-gradient-to-br from-gray-400 to-gray-500'
                          }`}>
                            <span className="text-base font-bold text-white">{applicant.initials}</span>
                          </div>
                          <h3 className="font-bold text-gray-900 mb-1 text-sm">{applicant.name}</h3>
                          <p className="text-xs text-gray-600">{applicant.type}</p>
                          {selectedApplicant === applicant.id && (
                            <div className="mt-2 text-xs text-blue-600 font-medium">✓ Ausgewählt</div>
                          )}
                        </button>
                      ))}

                      {/* Add New Entity Card */}
                      <button
                        onClick={() => setShowAddEntity(true)}
                        className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-4 hover:border-blue-400 hover:shadow-lg transition-all text-center group"
                      >
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-50 transition-colors">
                          <Plus className="h-6 w-6 text-gray-400 group-hover:text-blue-600" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-1 text-sm">Neuen Antragsteller hinzufügen</h3>
                        <p className="text-xs text-gray-600">Unternehmen verifizieren</p>
                      </button>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex justify-end gap-3 mt-8">
                      <button
                        onClick={() => {
                          if (selectedApplicant) {
                            setActiveSection('informationen')
                          } else {
                            alert('Bitte wählen Sie einen Antragsteller aus.')
                          }
                        }}
                        disabled={!selectedApplicant}
                        className={`px-6 py-3 rounded-lg transition-all font-medium ${
                          selectedApplicant
                            ? 'bg-[#004A8F] hover:bg-[#003870] text-white'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        Weiter
                      </button>
                    </div>
                  </>
                )}

                {/* Add Entity Flow - Type Selection */}
                {showAddEntity && !selectedEntityType && (
                  <div>
                    <div className="mb-8">
                      <button
                        onClick={() => setShowAddEntity(false)}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span className="text-sm font-medium">Zurück zur Auswahl</span>
                      </button>
                      <h1 className="text-2xl font-bold text-gray-900 mb-2">
                        Neuen Antragsteller hinzufügen
                      </h1>
                      <p className="text-gray-600">
                        Wählen Sie den Typ des Antragstellers aus.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                      <button
                        onClick={() => setSelectedEntityType('company')}
                        className="bg-white rounded-lg border-2 border-gray-200 p-6 hover:border-blue-400 hover:shadow-lg transition-all text-center group"
                      >
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                          <Building2 className="h-8 w-8 text-blue-600" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Unternehmen</h3>
                        <p className="text-sm text-gray-600">GmbH, AG, KG, etc.</p>
                      </button>

                      <button
                        onClick={() => setSelectedEntityType('public_body')}
                        className="bg-white rounded-lg border-2 border-gray-200 p-6 hover:border-blue-400 hover:shadow-lg transition-all text-center group"
                      >
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                          <Building2 className="h-8 w-8 text-green-600" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Öffentliche Einrichtung</h3>
                        <p className="text-sm text-gray-600">Behörden, Kommunen, etc.</p>
                      </button>

                      <button
                        onClick={() => setSelectedEntityType('third_person')}
                        className="bg-white rounded-lg border-2 border-gray-200 p-6 hover:border-blue-400 hover:shadow-lg transition-all text-center group"
                      >
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-200 transition-colors">
                          <User className="h-8 w-8 text-purple-600" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Für Dritte Person</h3>
                        <p className="text-sm text-gray-600">Privatperson</p>
                      </button>
                    </div>
                  </div>
                )}

                {/* Entity Verification Flow */}
                {showAddEntity && selectedEntityType && (
                  <div>
                    <div className="mb-8">
                      <button
                        onClick={() => {
                          setSelectedEntityType(null)
                          setCompanyData(null)
                          setCertificateFile(null)
                          setPassword('')
                        }}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span className="text-sm font-medium">Zurück zur Typauswahl</span>
                      </button>
                      <h1 className="text-2xl font-bold text-gray-900 mb-2">
                        {selectedEntityType === 'company' && 'Unternehmen verifizieren'}
                        {selectedEntityType === 'public_body' && 'Öffentliche Einrichtung verifizieren'}
                        {selectedEntityType === 'third_person' && 'Dritte Person hinzufügen'}
                      </h1>
                      <p className="text-gray-600">
                        {(selectedEntityType === 'company' || selectedEntityType === 'public_body') &&
                          'Verifizieren Sie mit ELSTER für eine schnellere Bearbeitung.'}
                        {selectedEntityType === 'third_person' &&
                          'Verifizieren Sie mit BundID oder geben Sie die Daten manuell ein.'}
                      </p>
                    </div>

                    {/* For Company/Public Body - Full ELSTER login with sidebar */}
                    {(selectedEntityType === 'company' || selectedEntityType === 'public_body') && !companyData && (
                      <div className="flex gap-6">
                        {/* Left sidebar with login methods */}
                        <div className="w-60 flex-shrink-0">
                          <div className="bg-white rounded-lg shadow-md overflow-hidden">
                            <button
                              onClick={() => setSelectedLoginMethod('certificate')}
                              className={`w-full p-4 flex items-center gap-3 text-left border-l-4 transition-all ${
                                selectedLoginMethod === 'certificate'
                                  ? 'border-[#004A8F] bg-white'
                                  : 'border-transparent hover:bg-gray-50'
                              }`}
                            >
                              <svg className="w-6 h-6 text-[#0066CC]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                <circle cx="16" cy="8" r="2" fill="currentColor" />
                              </svg>
                              <span className="font-medium text-gray-900">Zertifikatsdatei</span>
                            </button>

                            <button
                              onClick={() => setSelectedLoginMethod('elster-secure')}
                              className={`w-full p-4 flex items-center gap-3 text-left border-l-4 transition-all ${
                                selectedLoginMethod === 'elster-secure'
                                  ? 'border-[#004A8F] bg-white'
                                  : 'border-transparent hover:bg-gray-50'
                              }`}
                            >
                              <svg className="w-6 h-6 text-[#0066CC]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                              </svg>
                              <div>
                                <span className="font-medium text-[#0066CC]">ElsterSecure</span>
                                <span className="text-xs text-gray-500 ml-1">(Neu)</span>
                              </div>
                            </button>

                            <button
                              onClick={() => setSelectedLoginMethod('personal-id')}
                              className={`w-full p-4 flex items-center gap-3 text-left border-l-4 transition-all ${
                                selectedLoginMethod === 'personal-id'
                                  ? 'border-[#004A8F] bg-white'
                                  : 'border-transparent hover:bg-gray-50'
                              }`}
                            >
                              <svg className="w-6 h-6 text-[#0066CC]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                              </svg>
                              <span className="font-medium text-gray-900">Personalausweis</span>
                            </button>

                            <button
                              onClick={() => setSelectedLoginMethod('sicherheitsstick')}
                              className={`w-full p-4 flex items-center gap-3 text-left border-l-4 transition-all ${
                                selectedLoginMethod === 'sicherheitsstick'
                                  ? 'border-[#004A8F] bg-white'
                                  : 'border-transparent hover:bg-gray-50'
                              }`}
                            >
                              <svg className="w-6 h-6 text-[#0066CC]" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                              </svg>
                              <span className="font-medium text-gray-900">Sicherheitsstick</span>
                            </button>

                            <button
                              onClick={() => setSelectedLoginMethod('signaturkarte')}
                              className={`w-full p-4 flex items-center gap-3 text-left border-l-4 transition-all ${
                                selectedLoginMethod === 'signaturkarte'
                                  ? 'border-[#004A8F] bg-white'
                                  : 'border-transparent hover:bg-gray-50'
                              }`}
                            >
                              <svg className="w-6 h-6 text-[#0066CC]" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
                              </svg>
                              <span className="font-medium text-gray-900">Signaturkarte</span>
                            </button>
                          </div>
                        </div>

                        {/* Main content */}
                        <div className="flex-1">
                          {selectedLoginMethod === 'certificate' && (
                            <div className="bg-white rounded-lg border p-6">
                              <h2 className="text-xl font-semibold text-gray-900 mb-6">Zertifikatsdatei</h2>

                              <div className="space-y-6">
                                {loginError && (
                                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
                                    {loginError}
                                  </div>
                                )}

                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Zertifikatsdatei (.pfx)</label>
                                  <div className="flex gap-2">
                                    <input
                                      type="file"
                                      accept=".pfx,.p12"
                                      onChange={handleFileChange}
                                      className="hidden"
                                      id="certificate-upload-antrag"
                                    />
                                    <div className="flex-1 px-4 py-2.5 border-2 border-dashed border-gray-300 rounded bg-gray-50">
                                      <span className="text-gray-600 italic">
                                        {certificateFile?.name || 'Auswählen'}
                                      </span>
                                    </div>
                                    <button
                                      onClick={() => document.getElementById('certificate-upload-antrag')?.click()}
                                      type="button"
                                      className="px-6 py-2.5 bg-[#0066CC] text-white rounded hover:bg-[#0052A3] transition-colors font-medium"
                                    >
                                      Durchsuchen
                                    </button>
                                  </div>
                                </div>

                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Passwort</label>
                                  <div className="relative">
                                    <input
                                      type={showPassword ? 'text' : 'password'}
                                      value={password}
                                      onChange={(e) => setPassword(e.target.value)}
                                      className="w-full px-4 py-2.5 border border-gray-300 rounded focus:ring-2 focus:ring-[#004A8F] focus:border-transparent pr-10"
                                      placeholder="Mindestens 8 Zeichen"
                                      disabled={isLoading}
                                      onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !isLoading) {
                                          handleLogin()
                                        }
                                      }}
                                    />
                                    <button
                                      onClick={() => setShowPassword(!showPassword)}
                                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                      type="button"
                                    >
                                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                  </div>
                                  {password.length > 0 && password.length < 8 && (
                                    <p className="text-red-600 text-sm mt-1">Passwort muss mindestens 8 Zeichen lang sein</p>
                                  )}
                                </div>

                                <button
                                  onClick={handleLogin}
                                  disabled={isLoading || !certificateFile || password.length < 8}
                                  className="w-full py-3 bg-[#0066CC] text-white rounded hover:bg-[#0052A3] transition-colors font-medium text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                  {isLoading ? (
                                    <>
                                      <Loader2 className="w-5 h-5 animate-spin" />
                                      <span>Verbinde mit ELSTER...</span>
                                    </>
                                  ) : (
                                    'Login'
                                  )}
                                </button>
                              </div>
                            </div>
                          )}

                          {selectedLoginMethod === 'elster-secure' && (
                            <div className="bg-white rounded-lg border p-6">
                              <h2 className="text-xl font-semibold text-gray-900 mb-6">ElsterSecure</h2>
                              <p className="text-gray-600">QR-Code Login wird implementiert...</p>
                            </div>
                          )}

                          {selectedLoginMethod === 'personal-id' && (
                            <div className="bg-white rounded-lg border p-6">
                              <h2 className="text-xl font-semibold text-gray-900 mb-6">Mit Personalausweis einloggen</h2>

                              <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-6">
                                <li>Installieren Sie die AusweisApp (<a href="#" className="text-[#0066CC] hover:underline">Download</a>).</li>
                                <li>Starten Sie die AusweisApp auf Ihrem PC.</li>
                                <li>Legen Sie Ihren Personalausweis in das <a href="#" className="text-[#0066CC] hover:underline">Kartenlesegerät</a>.</li>
                              </ol>

                              <div className="bg-gray-50 border-l-4 border-gray-400 p-4 mb-6">
                                <h3 className="font-bold text-gray-900 mb-2">Wichtig:</h3>
                                <p className="text-sm text-gray-700">
                                  Ihr Personalausweis muss vom Bürgeramt freigeschaltet worden sein.
                                </p>
                              </div>

                              <button className="px-8 py-3 bg-[#0066CC] text-white rounded hover:bg-[#0052A3] transition-colors font-bold">
                                Login mit AusweisApp
                              </button>
                            </div>
                          )}

                          {selectedLoginMethod === 'sicherheitsstick' && (
                            <div className="bg-white rounded-lg border p-6">
                              <h2 className="text-xl font-semibold text-gray-900 mb-6">Sicherheitsstick</h2>

                              <p className="text-gray-700 mb-6">
                                Verwenden Sie den ElsterAuthenticator, um sich mit dem Sicherheitsstick in ELSTER anzumelden.
                              </p>

                              <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-6">
                                <li>Installieren Sie den ElsterAuthenticator (<a href="#" className="text-[#0066CC] hover:underline">Herunterladen</a>)</li>
                                <li>Starten Sie den ElsterAuthenticator auf Ihrem PC oder konfigurieren Sie ihn als Dienst</li>
                                <li>Klicken Sie auf die Schaltfläche "Weiter mit ElsterAuthenticator"</li>
                              </ol>

                              <div className="bg-gray-50 border-l-4 border-gray-400 p-4 mb-6">
                                <h3 className="font-bold text-gray-900 mb-2">Hinweis</h3>
                                <p className="text-sm text-gray-700">
                                  Falls Sie die Fehlermeldung "<strong>Fehler bei Aufruf des ElsterAuthenticators</strong>" erhalten, installieren Sie bitte die neueste Version des ElsterAuthenticators.
                                </p>
                              </div>

                              <button className="px-8 py-3 bg-[#0066CC] text-white rounded hover:bg-[#0052A3] transition-colors font-bold">
                                Weiter mit ElsterAuthenticator
                              </button>
                            </div>
                          )}

                          {selectedLoginMethod === 'signaturkarte' && (
                            <div className="bg-white rounded-lg border p-6">
                              <h2 className="text-xl font-semibold text-gray-900 mb-6">Signaturkarte</h2>

                              <p className="text-gray-700 mb-6">
                                Verwenden Sie den ElsterAuthenticator, um sich mit der Signaturkarte in ELSTER anzumelden.
                              </p>

                              <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-6">
                                <li>Installieren Sie den ElsterAuthenticator (<a href="#" className="text-[#0066CC] hover:underline">Herunterladen</a>)</li>
                                <li>Starten Sie den ElsterAuthenticator auf Ihrem PC oder konfigurieren Sie ihn als Dienst</li>
                                <li>Klicken Sie auf die Schaltfläche "Weiter mit ElsterAuthenticator"</li>
                              </ol>

                              <div className="bg-gray-50 border-l-4 border-gray-400 p-4 mb-6">
                                <h3 className="font-bold text-gray-900 mb-2">Hinweis</h3>
                                <p className="text-sm text-gray-700">
                                  Falls Sie die Fehlermeldung "<strong>Fehler bei Aufruf des ElsterAuthenticators</strong>" erhalten, installieren Sie bitte die neueste Version des ElsterAuthenticators.
                                </p>
                              </div>

                              <button className="px-8 py-3 bg-[#0066CC] text-white rounded hover:bg-[#0052A3] transition-colors font-bold">
                                Weiter mit ElsterAuthenticator
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Company data success screen */}
                    {(selectedEntityType === 'company' || selectedEntityType === 'public_body') && companyData && (
                      <div className="bg-white rounded-lg border p-6 max-w-2xl mx-auto">
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <h2 className="text-lg font-bold text-gray-900">Erfolgreich verbunden</h2>
                            <p className="text-xs text-gray-600">Unternehmensdaten wurden erfolgreich abgerufen</p>
                          </div>
                        </div>

                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                          <p className="text-xs text-gray-700">
                            <strong>Hinweis:</strong> Die folgenden Daten stammen aus dem ELSTER-System.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <h3 className="text-sm font-semibold text-gray-900 mb-2">Unternehmensdaten</h3>
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Unternehmensname</label>
                                <div className="px-3 py-2 bg-gray-50 border border-gray-200 rounded text-sm text-gray-900">
                                  {companyData.name}
                                </div>
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Rechtsform</label>
                                <div className="px-3 py-2 bg-gray-50 border border-gray-200 rounded text-sm text-gray-900">
                                  {companyData.legalForm}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-200 flex gap-3">
                            <button
                              onClick={handleCreateApplicant}
                              className="flex-1 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors font-semibold"
                            >
                              Antragsteller anlegen
                            </button>
                            <button
                              onClick={() => {
                                setCompanyData(null)
                                setCertificateFile(null)
                                setPassword('')
                              }}
                              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                            >
                              Zurück
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* For Third Person - Simple login button that opens modal */}
                    {selectedEntityType === 'third_person' && (
                      <div className="max-w-md mx-auto">
                        <div className="bg-white rounded-lg border-2 border-gray-200 p-8 shadow-lg">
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
                          <h3 className="text-xl font-bold text-gray-900 mb-4">Für Personen</h3>
                          <p className="text-gray-600 mb-6">
                            mit <strong>Online-Ausweis</strong> oder <strong>ELSTER-Zertifikat</strong> anmelden.
                          </p>
                          <button
                            onClick={handleStartAuth}
                            className="w-full bg-[#475569] text-white px-6 py-4 rounded hover:bg-[#334155] transition-colors font-bold text-base flex items-center justify-center space-x-2"
                          >
                            <ExternalLink className="h-5 w-5" />
                            <span>Anmelden</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeSection === 'informationen' && (
              <div>
                <div className="text-center mb-8">
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
                    • Schritt 2: Informationen
                  </span>
                  <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    Erfassung der Antragsdaten
                  </h1>
                  <p className="text-gray-600">
                    Bitte füllen Sie alle Abschnitte sorgfältig aus. Ihre Daten werden automatisch gespeichert und können jederzeit bearbeitet werden.
                  </p>
                </div>

                {/* Informational Content */}
                <div className="bg-white rounded-lg border p-8 mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Informationen</h2>

                  <div className="prose max-w-none text-gray-700 space-y-4">
                    <p>
                      Nutzen Sie vorhandene Informationen durch die direkte elektronische Übertragung Ihrer Daten aus dem BundID-Nutzerkonto:
                    </p>

                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-4">
                      <p className="text-sm">
                        Melden Sie sich mit einem Identitätsnachweis (z.B. mit Ihrer ID aus Schöneweide oder mit der BundID App der
                        Bundesdruckerei) an und nutzen Sie das ID-Konto. Mit dieser Anmeldung werden Ihnen bis zu 15 Datenfelder
                        automatisch ausgefüllt, z.B. Vor- und Nachname, Adresse sowie Geburtsdatum. Damit sparen Sie Zeit und Fehler
                        bei der Datenerfassung werden minimiert.
                      </p>
                    </div>

                    <p className="font-semibold mt-6">
                      Diese Antragsstellung kann genutzt werden für:
                    </p>

                    <ul className="list-disc pl-6 space-y-2">
                      <li>Natürliche Personen (insbesondere auch selbständige Einzelpersonen ohne Gewerbeschein);</li>
                      <li>Personengesellschaften (z.B. KG, GmbH & Co. KG, OHG);</li>
                      <li>Kapitalgesellschaften (z.B. GmbH, UG, AG);</li>
                      <li>Körperschaften des öffentlichen Rechts (z.B. Körperschaft);</li>
                      <li>Anstalten des öffentlichen Rechts (z.B. Anstalt, rechtsfähige Anstalt);</li>
                      <li>Vereine (nicht rechtsfähige und rechtsfähige e.V., eingetragene Genossenschaften);</li>
                      <li>Stiftungen (nicht rechtsfähige und rechtsfähige Stiftungen);</li>
                      <li>Sonstige Rechtsformen (z.B. Erbengemeinschaft, Gesellschaft bürgerlichen Rechts, Partenreederei).</li>
                    </ul>

                    <div className="mt-6 flex items-start gap-2">
                      <input
                        type="checkbox"
                        id="acknowledge"
                        className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label htmlFor="acknowledge" className="text-sm">
                        Ich habe die oben genannten Erläuterungen verstanden.
                      </label>
                    </div>
                  </div>
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between gap-3 mt-8">
                  <button
                    onClick={() => setActiveSection('antragsteller-auswaehlen')}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Zurück
                  </button>
                  <button
                    onClick={() => setActiveSection('antragsteller')}
                    className="px-6 py-3 bg-[#004A8F] hover:bg-[#003870] text-white rounded-lg transition-all font-medium"
                  >
                    Weiter
                  </button>
                </div>
              </div>
            )}

            {/* Other sections - placeholders */}
            {activeSection !== 'informationen' && activeSection !== 'antragsteller-auswaehlen' && (
              <div>
                <div className="text-center mb-8">
                  <h1 className="text-3xl font-bold text-gray-900 mb-4 capitalize">
                    {activeSection.replace('_', ' ')}
                  </h1>
                  <p className="text-gray-600">
                    Dieser Abschnitt wird noch definiert.
                  </p>
                </div>

                <div className="bg-white rounded-lg border p-8">
                  <p className="text-gray-600">Inhalt für {activeSection} kommt hier.</p>
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between gap-3 mt-8">
                  <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                    Zurück
                  </button>
                  <button className="px-6 py-3 bg-[#004A8F] hover:bg-[#003870] text-white rounded-lg transition-all font-medium">
                    Weiter
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#004A8F] transition-colors">Impressum</a>
            <a href="#" className="hover:text-[#004A8F] transition-colors">Datenschutz</a>
            <a href="#" className="hover:text-[#004A8F] transition-colors">AGB</a>
          </div>
          <div className="text-gray-500">
            © 2025 Demo Investitionsbank
          </div>
        </div>
      </footer>

      {/* Authentication Modal (for third person BundID only) */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Ausweisen</h2>
              <button
                onClick={handleCloseAuthModal}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Step Indicator */}
            <div className="px-6 pt-6">
              <div className="flex items-center justify-center space-x-4 mb-8">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 font-bold text-lg ${
                  authStep >= 1 ? 'border-[#004A8F] bg-[#004A8F] text-white' : 'border-gray-300 text-gray-400'
                }`}>
                  1
                </div>
                <div className={`w-16 h-0.5 ${authStep >= 2 ? 'bg-[#004A8F]' : 'bg-gray-300'}`}></div>
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 font-bold text-lg ${
                  authStep >= 2 ? 'border-[#004A8F] bg-[#004A8F] text-white' : 'border-gray-300 text-gray-400'
                }`}>
                  2
                </div>
                <div className={`w-16 h-0.5 ${authStep >= 3 ? 'bg-[#004A8F]' : 'bg-gray-300'}`}></div>
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 font-bold text-lg ${
                  authStep >= 3 ? 'border-[#007A3D] bg-[#007A3D] text-white' : 'border-gray-300 text-gray-400'
                }`}>
                  3
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="px-6 pb-6">
              {/* Step 1: Checklist */}
              {authStep === 1 && (
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    Haben Sie alles für die Anmeldung?
                  </h3>
                  <p className="text-sm text-gray-700 mb-4">
                    Bitte halten Sie Folgendes bereit, um sich mit Ihrem Online-Ausweis anzumelden.
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-3 pb-3 border-b border-gray-200">
                      <div className="w-12 h-12 rounded-full border-2 border-gray-900 flex items-center justify-center flex-shrink-0">
                        <CreditCard className="h-5 w-5 text-gray-900" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base font-bold text-gray-900">Ihren Online-Ausweis</h4>
                      </div>
                    </div>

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
                    onClick={handleProceedAuth}
                    className="w-full bg-[#475569] text-white px-6 py-3 rounded hover:bg-[#334155] transition-colors font-bold text-base"
                  >
                    WEITER MIT AUSWEISAPP
                  </button>
                </div>
              )}

              {/* Step 2: Authenticating */}
              {authStep === 2 && (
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
              {authStep === 3 && (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="w-20 h-20 bg-[#007A3D] rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Verifizierung erfolgreich!
                  </h3>
                  <p className="text-lg text-gray-600 text-center max-w-md">
                    Antragsteller wurde erfolgreich hinzugefügt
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
