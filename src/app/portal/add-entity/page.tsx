'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  Eye,
  Home,
  FileText,
  Folder,
  CheckSquare,
  Mail,
  User,
  LogOut,
  Menu,
  Search,
  X,
  Loader2,
  ChevronDown,
  CheckCircle2,
  Building2
} from 'lucide-react'
import { fetchCompanyData, type CompanyData } from '@/lib/mockCompanyData'

export default function AddEntityPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const type = searchParams.get('type') || 'company'
  const [selectedLoginMethod, setSelectedLoginMethod] = useState('certificate')
  const [showPassword, setShowPassword] = useState(false)
  const [showSkipWarning, setShowSkipWarning] = useState(false)
  const [sidebarExpanded, setSidebarExpanded] = useState(false)

  // Certificate upload states
  const [certificateFile, setCertificateFile] = useState<File | null>(null)
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [companyData, setCompanyData] = useState<CompanyData | null>(null)
  const [loginError, setLoginError] = useState('')
  const [showManualEntry, setShowManualEntry] = useState(false)
  const [manualCompanyData, setManualCompanyData] = useState<Partial<CompanyData>>({
    name: '',
    legalForm: '',
    taxId: '',
    vatId: '',
    address: {
      street: '',
      postalCode: '',
      city: '',
      country: 'Deutschland'
    },
    registrationCourt: '',
    registrationNumber: '',
    representative: {
      name: ''
    },
    contact: {
      email: ''
    }
  })

  const entityType = type === 'public_body' ? 'public_body' : type === 'third_person' ? 'third_person' : 'company'

  const handleSkipLogin = () => {
    setShowSkipWarning(true)
  }

  const handleConfirmSkip = () => {
    setShowSkipWarning(false)
    setShowManualEntry(true)
  }

  const handleManualDataChange = (field: string, value: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setManualCompanyData(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof CompanyData] as any),
          [child]: value
        }
      }))
    } else {
      setManualCompanyData(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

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
    // Determine which data to use (ELSTER verified or manual entry)
    const dataToStore = companyData || manualCompanyData
    const isVerified = !!companyData

    // Store company data in localStorage to be picked up by dashboard
    if (dataToStore && dataToStore.name) {
      const existingApplicants = JSON.parse(localStorage.getItem('applicants') || '[]')
      const newApplicant = {
        id: Date.now().toString(),
        type: 'company',
        name: dataToStore.name,
        verified: isVerified,
        data: dataToStore,
        createdAt: new Date().toISOString()
      }
      localStorage.setItem('applicants', JSON.stringify([...existingApplicants, newApplicant]))
    }

    router.push('/portal/dashboard')
  }

  const handleDisconnect = () => {
    // Reset to login screen
    setCompanyData(null)
    setCertificateFile(null)
    setPassword('')
    setLoginError('')
  }

  // Third person - simple form with dashboard layout
  if (entityType === 'third_person') {
    return (
      <div className="min-h-screen bg-gray-50">
      <div className="min-h-screen bg-gradient-to-br from-[#004A8F] via-[#0066B3] to-[#0088CC] flex">
        {/* Sidebar - matching dashboard exactly */}
        <aside className={`${sidebarExpanded ? 'w-64' : 'w-20'} bg-white shadow-2xl flex flex-col py-6 relative z-10 border-r border-gray-200 transition-all duration-300`}>
          <div className="px-6 mb-6">
            <div className="w-11 h-11 bg-[#004A8F] rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <span className="text-white font-bold text-base">IB</span>
            </div>
          </div>

          <button
            onClick={() => setSidebarExpanded(!sidebarExpanded)}
            className={`${sidebarExpanded ? 'mx-4 justify-start px-4' : 'mx-auto'} flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all hover:bg-gray-100 py-2.5 rounded-lg group`}
          >
            <Menu className="h-5 w-5 flex-shrink-0" />
            {sidebarExpanded && <span className="text-sm font-medium">Menü</span>}
          </button>

          <button
            className={`${sidebarExpanded ? 'mx-4 justify-start px-4' : 'mx-auto flex-col'} flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all hover:bg-gray-100 py-2.5 rounded-lg group mt-2 relative`}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
              <span className="text-xs font-bold text-white">AB</span>
            </div>
            {sidebarExpanded ? (
              <div className="flex flex-col items-start flex-1">
                <span className="text-sm font-medium text-gray-900">Alexander Bauer</span>
                <span className="text-xs text-gray-500">Privatperson</span>
              </div>
            ) : (
              <span className="text-xs mt-1 font-medium">Rolle</span>
            )}
            {sidebarExpanded && <ChevronDown className="h-4 w-4 flex-shrink-0" />}
          </button>

          <div className="h-px mx-4 bg-gray-200 my-4"></div>

          <nav className="space-y-1 px-4">
            <button
              onClick={() => router.push('/portal/dashboard')}
              className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all p-2.5 rounded-lg hover:bg-gray-100`}
            >
              <Home className="h-5 w-5 flex-shrink-0" />
              {sidebarExpanded && <span className="text-sm font-medium">Übersicht</span>}
            </button>

            <button className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all p-2.5 rounded-lg hover:bg-gray-100`}>
              <FileText className="h-5 w-5 flex-shrink-0" />
              {sidebarExpanded && <span className="text-sm font-medium">Anträge</span>}
            </button>

            <button className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all p-2.5 rounded-lg hover:bg-gray-100`}>
              <Folder className="h-5 w-5 flex-shrink-0" />
              {sidebarExpanded && <span className="text-sm font-medium">Dokumente</span>}
            </button>

            <button className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all p-2.5 rounded-lg hover:bg-gray-100 relative`}>
              <CheckSquare className="h-5 w-5 flex-shrink-0" />
              {sidebarExpanded && <span className="text-sm font-medium">Aufgaben</span>}
              <span className="absolute top-2 left-8 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            <button className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all p-2.5 rounded-lg hover:bg-gray-100 relative`}>
              <Mail className="h-5 w-5 flex-shrink-0" />
              {sidebarExpanded && <span className="text-sm font-medium">Nachrichten</span>}
              <span className="absolute top-2 left-8 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            <button className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all p-2.5 rounded-lg hover:bg-gray-100`}>
              <User className="h-5 w-5 flex-shrink-0" />
              {sidebarExpanded && <span className="text-sm font-medium">Profil</span>}
            </button>
          </nav>

          <div className="flex-1"></div>

          <div className="px-4 pb-4 border-t border-gray-200 pt-4">
            <button className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 text-gray-600 hover:text-red-600 transition-all p-2.5 rounded-lg hover:bg-red-50`}>
              <LogOut className="h-5 w-5 flex-shrink-0" />
              {sidebarExpanded && <span className="text-sm font-medium">Abmelden</span>}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          <header className="px-12 py-5 flex items-center justify-between flex-shrink-0 border-b border-white/10">
            <div className="flex items-center space-x-2">
              <Home className="h-5 w-5 text-white/80" />
              <span className="text-sm text-white/90 font-medium">Dritte Person hinzufügen</span>
            </div>

            <div className="relative w-96">
              <input
                type="text"
                placeholder="Suchbegriff eingeben..."
                className="w-full px-4 py-2 pr-10 text-sm rounded-lg bg-white/95 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 border-0"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </header>

          <div className="flex-1 px-12 py-8">
            <h1 className="text-2xl font-bold text-white mb-6 drop-shadow-sm">Dritte Person hinzufügen</h1>

            <div className="max-w-2xl">
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-white/20">
                <p className="text-gray-600 mb-6">Geben Sie die Daten der Person ein, für die Sie antragen möchten.</p>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Vollständiger Name *</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                      placeholder="z.B. Max Mustermann"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Geburtsdatum *</label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                    />
                  </div>

                  <div className="flex items-center space-x-3 pt-4">
                    <button
                      onClick={() => router.back()}
                      className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                    >
                      Abbrechen
                    </button>
                    <button
                      onClick={() => router.push('/portal/dashboard')}
                      className="flex-1 px-6 py-3 bg-[#004A8F] hover:bg-[#003870] text-white rounded-lg transition-all font-medium"
                    >
                      Hinzufügen
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    )
  }

  // Company or Public Body - ELSTER style login with dashboard layout
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#004A8F] via-[#0066B3] to-[#0088CC] flex">
      {/* Sidebar - matching dashboard exactly */}
      <aside className={`${sidebarExpanded ? 'w-64' : 'w-20'} bg-white shadow-2xl flex flex-col py-6 relative z-10 border-r border-gray-200 transition-all duration-300`}>
        <div className="px-6 mb-6">
          <div className="w-11 h-11 bg-[#004A8F] rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105">
            <span className="text-white font-bold text-base">IB</span>
          </div>
        </div>

        <button
          onClick={() => setSidebarExpanded(!sidebarExpanded)}
          className={`${sidebarExpanded ? 'mx-4 justify-start px-4' : 'mx-auto'} flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all hover:bg-gray-100 py-2.5 rounded-lg group`}
        >
          <Menu className="h-5 w-5 flex-shrink-0" />
          {sidebarExpanded && <span className="text-sm font-medium">Menü</span>}
        </button>

        <button
          className={`${sidebarExpanded ? 'mx-4 justify-start px-4' : 'mx-auto flex-col'} flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all hover:bg-gray-100 py-2.5 rounded-lg group mt-2 relative`}
        >
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
            <span className="text-xs font-bold text-white">AB</span>
          </div>
          {sidebarExpanded ? (
            <div className="flex flex-col items-start flex-1">
              <span className="text-sm font-medium text-gray-900">Alexander Bauer</span>
              <span className="text-xs text-gray-500">Privatperson</span>
            </div>
          ) : (
            <span className="text-xs mt-1 font-medium">Rolle</span>
          )}
          {sidebarExpanded && <ChevronDown className="h-4 w-4 flex-shrink-0" />}
        </button>

        <div className="h-px mx-4 bg-gray-200 my-4"></div>

        <nav className="space-y-1 px-4">
          <button
            onClick={() => router.push('/portal/dashboard')}
            className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all p-2.5 rounded-lg hover:bg-gray-100`}
          >
            <Home className="h-5 w-5 flex-shrink-0" />
            {sidebarExpanded && <span className="text-sm font-medium">Übersicht</span>}
          </button>

          <button className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all p-2.5 rounded-lg hover:bg-gray-100`}>
            <FileText className="h-5 w-5 flex-shrink-0" />
            {sidebarExpanded && <span className="text-sm font-medium">Anträge</span>}
          </button>

          <button className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all p-2.5 rounded-lg hover:bg-gray-100`}>
            <Folder className="h-5 w-5 flex-shrink-0" />
            {sidebarExpanded && <span className="text-sm font-medium">Dokumente</span>}
          </button>

          <button className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all p-2.5 rounded-lg hover:bg-gray-100 relative`}>
            <CheckSquare className="h-5 w-5 flex-shrink-0" />
            {sidebarExpanded && <span className="text-sm font-medium">Aufgaben</span>}
            <span className="absolute top-2 left-8 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          <button className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all p-2.5 rounded-lg hover:bg-gray-100 relative`}>
            <Mail className="h-5 w-5 flex-shrink-0" />
            {sidebarExpanded && <span className="text-sm font-medium">Nachrichten</span>}
            <span className="absolute top-2 left-8 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          <button className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all p-2.5 rounded-lg hover:bg-gray-100`}>
            <User className="h-5 w-5 flex-shrink-0" />
            {sidebarExpanded && <span className="text-sm font-medium">Profil</span>}
          </button>
        </nav>

        <div className="flex-1"></div>

        <div className="px-4 pb-4 border-t border-gray-200 pt-4">
          <button className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 text-gray-600 hover:text-red-600 transition-all p-2.5 rounded-lg hover:bg-red-50`}>
            <LogOut className="h-5 w-5 flex-shrink-0" />
            {sidebarExpanded && <span className="text-sm font-medium">Abmelden</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="px-12 py-5 flex items-center justify-between flex-shrink-0 border-b border-white/10">
          <div className="flex items-center space-x-2">
            <Home className="h-5 w-5 text-white/80" />
            <span className="text-sm text-white/90 font-medium">
              {entityType === 'company' ? 'Unternehmenskonto verbinden' : 'Organisationskonto verbinden'}
            </span>
          </div>

          <div className="relative w-96">
            <input
              type="text"
              placeholder="Suchbegriff eingeben..."
              className="w-full px-4 py-2 pr-10 text-sm rounded-lg bg-white/95 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 border-0"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </header>

        <div className="flex-1 px-8 py-6 overflow-y-auto">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="mb-3">
                  <img
                    src="/images/unternehmenskonto-logo.png"
                    alt={entityType === 'company' ? 'Mein Unternehmenskonto' : 'Mein Organisationskonto'}
                    className="h-12"
                  />
                </div>
                <h1 className="text-2xl font-bold text-white">
                  Optionen für Login mit <span style={{ color: '#99CC00' }}>ELSTER</span>
                </h1>
              </div>
              <div className="text-4xl font-bold" style={{ color: '#99CC00' }}>
                ELSTER
              </div>
            </div>
            <p className="text-sm text-white/90">
              Verbinden Sie Ihr {entityType === 'company' ? 'Unternehmenskonto' : 'Organisationskonto'} für eine automatische Verifizierung und schnellere Bearbeitung.
            </p>
          </div>

          <div className="px-[10%]">
          <div className={`flex gap-5 ${companyData ? 'justify-center' : ''}`}>
            {/* Left sidebar with login methods - hide when logged in */}
            {!companyData && !showManualEntry && (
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
                  onClick={() => setSelectedLoginMethod('security-stick')}
                  className={`w-full p-4 flex items-center gap-3 text-left border-l-4 transition-all ${
                    selectedLoginMethod === 'security-stick'
                      ? 'border-[#004A8F] bg-white'
                      : 'border-transparent hover:bg-gray-50'
                  }`}
                >
                  <svg className="w-6 h-6 text-[#0066CC]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <span className="font-medium text-gray-900">Sicherheitsstick</span>
                </button>

                <button
                  onClick={() => setSelectedLoginMethod('signature-card')}
                  className={`w-full p-4 flex items-center gap-3 text-left border-l-4 transition-all ${
                    selectedLoginMethod === 'signature-card'
                      ? 'border-[#004A8F] bg-white'
                      : 'border-transparent hover:bg-gray-50'
                  }`}
                >
                  <svg className="w-6 h-6 text-[#0066CC]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  <span className="font-medium text-gray-900">Signaturkarte</span>
                </button>
              </div>
            </div>
            )}

            {/* Main content area */}
            <div className="flex gap-5 flex-1">
              <div className="flex-1">
                {/* Manual Entry Form */}
                {showManualEntry && (
                  <div className="bg-white rounded-lg shadow-md p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">Manuelle Dateneingabe</h2>
                        <p className="text-xs text-gray-600">Unternehmen wird als nicht verifiziert angelegt</p>
                      </div>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
                      <p className="text-xs text-gray-700">
                        <strong>Hinweis:</strong> Bitte füllen Sie alle Pflichtfelder aus. Das Unternehmen wird ohne ELSTER-Verifizierung angelegt.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* Company Basic Info */}
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                          <Building2 className="w-4 h-4" />
                          Unternehmensdaten
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Unternehmensname *</label>
                            <input
                              type="text"
                              value={manualCompanyData.name}
                              onChange={(e) => handleManualDataChange('name', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                              placeholder="z.B. Mustermann GmbH"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Rechtsform *</label>
                            <input
                              type="text"
                              value={manualCompanyData.legalForm}
                              onChange={(e) => handleManualDataChange('legalForm', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                              placeholder="z.B. GmbH"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Steuernummer *</label>
                            <input
                              type="text"
                              value={manualCompanyData.taxId}
                              onChange={(e) => handleManualDataChange('taxId', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                              placeholder="z.B. 123/456/78901"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Umsatzsteuer-ID</label>
                            <input
                              type="text"
                              value={manualCompanyData.vatId}
                              onChange={(e) => handleManualDataChange('vatId', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                              placeholder="z.B. DE123456789"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Address */}
                      <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-2">Adresse</h3>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="col-span-2">
                            <label className="block text-xs font-medium text-gray-500 mb-1">Straße & Hausnummer *</label>
                            <input
                              type="text"
                              value={manualCompanyData.address?.street}
                              onChange={(e) => handleManualDataChange('address.street', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                              placeholder="z.B. Musterstraße 123"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">PLZ *</label>
                            <input
                              type="text"
                              value={manualCompanyData.address?.postalCode}
                              onChange={(e) => handleManualDataChange('address.postalCode', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                              placeholder="z.B. 10115"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Stadt *</label>
                            <input
                              type="text"
                              value={manualCompanyData.address?.city}
                              onChange={(e) => handleManualDataChange('address.city', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                              placeholder="z.B. Berlin"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Registration Details */}
                      <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-2">Registrierung</h3>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Registergericht</label>
                            <input
                              type="text"
                              value={manualCompanyData.registrationCourt}
                              onChange={(e) => handleManualDataChange('registrationCourt', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                              placeholder="z.B. Amtsgericht Berlin"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Registernummer</label>
                            <input
                              type="text"
                              value={manualCompanyData.registrationNumber}
                              onChange={(e) => handleManualDataChange('registrationNumber', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                              placeholder="z.B. HRB 12345 B"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Representative */}
                      <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-2">Vertretungsberechtigt</h3>
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">Name</label>
                          <input
                            type="text"
                            value={manualCompanyData.representative?.name}
                            onChange={(e) => handleManualDataChange('representative.name', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                            placeholder="z.B. Max Mustermann"
                          />
                        </div>
                      </div>

                      {/* Contact */}
                      <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-2">Kontaktdaten</h3>
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">E-Mail *</label>
                          <input
                            type="email"
                            value={manualCompanyData.contact?.email}
                            onChange={(e) => handleManualDataChange('contact.email', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                            placeholder="z.B. info@unternehmen.de"
                          />
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="pt-4 border-t border-gray-200 space-y-3">
                        <button
                          onClick={handleCreateApplicant}
                          disabled={!manualCompanyData.name || !manualCompanyData.legalForm || !manualCompanyData.taxId || !manualCompanyData.address?.street || !manualCompanyData.address?.postalCode || !manualCompanyData.address?.city || !manualCompanyData.contact?.email}
                          className="w-full py-2.5 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors font-semibold text-base shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Antragsteller anlegen (nicht verifiziert)
                        </button>
                        <button
                          onClick={() => {
                            setShowManualEntry(false)
                            setManualCompanyData({
                              name: '',
                              legalForm: '',
                              taxId: '',
                              vatId: '',
                              address: {
                                street: '',
                                postalCode: '',
                                city: '',
                                country: 'Deutschland'
                              },
                              registrationCourt: '',
                              registrationNumber: '',
                              representative: {
                                name: ''
                              },
                              contact: {
                                email: ''
                              }
                            })
                          }}
                          className="w-full py-2 border-2 border-gray-300 text-gray-700 rounded-lg transition-colors font-medium text-sm hover:bg-gray-50"
                        >
                          Zurück zum Login
                        </button>
                        <p className="text-xs text-gray-500 text-center">
                          * Pflichtfelder müssen ausgefüllt werden
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {selectedLoginMethod === 'certificate' && !companyData && !showManualEntry && (
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Zertifikatsdatei</h2>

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
                            type="text"
                            value={certificateFile?.name || ''}
                            placeholder="Auswählen"
                            className="flex-1 px-4 py-2.5 border border-gray-300 rounded focus:ring-2 focus:ring-[#004A8F] focus:border-transparent bg-gray-50"
                            readOnly
                          />
                          <label className="px-6 py-2.5 bg-[#0066CC] text-white rounded hover:bg-[#0052A3] transition-colors font-medium cursor-pointer">
                            Durchsuchen
                            <input
                              type="file"
                              accept=".pfx"
                              onChange={handleFileChange}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Passwort (min. 8 Zeichen)</label>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded focus:ring-2 focus:ring-[#004A8F] focus:border-transparent pr-10"
                            placeholder="Passwort eingeben"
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
                            <Eye className="w-5 h-5" />
                          </button>
                        </div>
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

                      <div className="pt-4 border-t border-gray-200 space-y-2">
                        <a href="#" className="text-sm text-[#0066CC] hover:underline block">
                          Zertifikatsdatei verloren oder Zertifikat abgelaufen?
                        </a>
                        <a href="#" className="text-sm text-[#0066CC] hover:underline block">
                          Passwort vergessen?
                        </a>
                      </div>

                      <div className="pt-4 border-t border-gray-200 flex items-center justify-center">
                        <button
                          onClick={handleSkipLogin}
                          className="text-[#0066CC] hover:text-[#0052A3] underline font-medium text-sm"
                        >
                          Ohne {entityType === 'company' ? 'Unternehmenskonto' : 'Organisationskonto'} fortfahren
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {selectedLoginMethod === 'certificate' && companyData && (
                  <div className="bg-white rounded-lg shadow-md p-4 w-full">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-gray-900">Erfolgreich verbunden</h2>
                        <p className="text-xs text-gray-600">Unternehmensdaten wurden erfolgreich abgerufen</p>
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 mb-3">
                      <p className="text-xs text-gray-700">
                        <strong>Hinweis:</strong> Die folgenden Daten stammen aus dem ELSTER-System und können nicht bearbeitet werden.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* Company Basic Info */}
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                          <Building2 className="w-4 h-4" />
                          Unternehmensdaten
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-0.5">Unternehmensname</label>
                            <div className="px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900 font-medium">
                              {companyData.name}
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-0.5">Rechtsform</label>
                            <div className="px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                              {companyData.legalForm}
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-0.5">Steuernummer</label>
                            <div className="px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                              {companyData.taxId}
                            </div>
                          </div>
                          {companyData.vatId && (
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-0.5">Umsatzsteuer-ID</label>
                              <div className="px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                                {companyData.vatId}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Address */}
                      <div>
                        <h3 className="text-xs font-semibold text-gray-700 mb-1.5">Adresse</h3>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="col-span-2">
                            <label className="block text-xs font-medium text-gray-500 mb-0.5">Straße & Hausnummer</label>
                            <div className="px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                              {companyData.address.street}
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-0.5">PLZ</label>
                            <div className="px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                              {companyData.address.postalCode}
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-0.5">Stadt</label>
                            <div className="px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                              {companyData.address.city}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Registration Details */}
                      {companyData.registrationCourt && (
                        <div>
                          <h3 className="text-xs font-semibold text-gray-700 mb-1.5">Registrierung</h3>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-0.5">Registergericht</label>
                              <div className="px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                                {companyData.registrationCourt}
                              </div>
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-0.5">Registernummer</label>
                              <div className="px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                                {companyData.registrationNumber}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Representative */}
                      {companyData.representative && (
                        <div>
                          <h3 className="text-sm font-semibold text-gray-700 mb-2">Vertretungsberechtigt</h3>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Name</label>
                            <div className="px-3 py-2 bg-gray-50 border border-gray-200 rounded text-sm text-gray-900">
                              {companyData.representative.name}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Contact */}
                      <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-2">Kontaktdaten</h3>
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">E-Mail</label>
                          <div className="px-3 py-2 bg-gray-50 border border-gray-200 rounded text-sm text-gray-900">
                            {companyData.contact.email}
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="pt-4 border-t border-gray-200 space-y-3">
                        <button
                          onClick={handleCreateApplicant}
                          className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors font-semibold text-base shadow-md hover:shadow-lg"
                        >
                          Antragsteller anlegen
                        </button>
                        <button
                          onClick={handleDisconnect}
                          className="w-full py-2 border-2 border-gray-300 text-gray-700 rounded-lg transition-colors font-medium text-sm hover:bg-gray-50"
                        >
                          Zurück
                        </button>
                        <p className="text-xs text-gray-500 text-center">
                          Das Unternehmen wird als verifizierter Antragsteller in Ihrem Workspace angelegt.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {selectedLoginMethod === 'elster-secure' && (
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">ElsterSecure</h2>

                    <div className="space-y-6">
                      <div className="text-center">
                        <h3 className="text-lg font-semibold mb-2">Login mit QR-Code</h3>
                        <p className="text-sm text-gray-600 mb-4">
                          Scannen Sie folgenden QR-Code mit der ElsterSecure-App.
                        </p>
                        <p className="text-sm text-gray-600 mb-4">
                          Login Versuch ist gültig bis 16:17 Uhr
                        </p>

                        <div className="bg-gray-100 p-6 rounded-lg inline-block mb-6">
                          <div className="w-64 h-64 bg-white flex items-center justify-center border-2 border-gray-300">
                            <div className="text-gray-400 text-sm">QR-Code Platzhalter</div>
                          </div>
                        </div>

                        <button className="w-full py-3 bg-[#0066CC] text-white rounded hover:bg-[#0052A3] transition-colors font-medium">
                          ElsterSecure auf diesem Gerät nutzen
                        </button>

                        <p className="text-xs text-gray-600 mt-4">
                          Bei Klicken des Links öffnet sich die auf diesem Gerät installierte App ElsterSecure.
                        </p>
                      </div>

                      <div className="pt-4 border-t border-gray-200 space-y-2">
                        <a href="#" className="text-sm text-[#0066CC] hover:underline block">
                          Smartphone verloren?
                        </a>
                        <a href="#" className="text-sm text-[#0066CC] hover:underline block">
                          Zugriff auf Zugangsschlüssel nicht möglich?
                        </a>
                      </div>

                      <div className="pt-4 border-t border-gray-200 flex items-center justify-center">
                        <button
                          onClick={handleSkipLogin}
                          className="text-[#0066CC] hover:text-[#0052A3] underline font-medium text-sm"
                        >
                          Ohne {entityType === 'company' ? 'Unternehmenskonto' : 'Organisationskonto'} fortfahren
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {selectedLoginMethod === 'personal-id' && (
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Mit Personalausweis einloggen.</h2>

                    <div className="space-y-4">
                      <ol className="list-decimal list-inside space-y-2 text-gray-700">
                        <li>
                          Installieren Sie die AusweisApp{' '}
                          <a href="#" className="text-[#0066CC] hover:underline">
                            (Download)
                          </a>
                          .
                        </li>
                        <li>Starten Sie die AusweisApp auf Ihrem PC.</li>
                        <li>
                          Legen Sie Ihren Personalausweis in das{' '}
                          <a href="#" className="text-[#0066CC] hover:underline">
                            Kartenlesegerät
                          </a>
                          .
                        </li>
                      </ol>

                      <div className="bg-amber-50 border border-amber-200 rounded p-4">
                        <p className="text-sm font-semibold text-gray-900 mb-1">Wichtig:</p>
                        <p className="text-sm text-gray-700">
                          Ihr Personalausweis muss vom Bürgeramt freigeschaltet worden sein.
                        </p>
                      </div>

                      <button className="w-full py-3 bg-[#0066CC] text-white rounded hover:bg-[#0052A3] transition-colors font-medium">
                        Login mit AusweisApp
                      </button>

                      <div className="pt-4 border-t border-gray-200 flex items-center justify-center">
                        <button
                          onClick={handleSkipLogin}
                          className="text-[#0066CC] hover:text-[#0052A3] underline font-medium text-sm"
                        >
                          Ohne {entityType === 'company' ? 'Unternehmenskonto' : 'Organisationskonto'} fortfahren
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {selectedLoginMethod === 'security-stick' && (
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Sicherheitsstick</h2>

                    <div className="space-y-4">
                      <p className="text-gray-700">
                        Verwenden Sie den ElsterAuthenticator, um sich mit dem Sicherheitsstick in ELSTER anzumelden.
                      </p>

                      <ol className="list-decimal list-inside space-y-2 text-gray-700">
                        <li>
                          Installieren Sie den ElsterAuthenticator{' '}
                          <a href="#" className="text-[#0066CC] hover:underline">
                            (Herunterladen)
                          </a>
                        </li>
                        <li>
                          Starten Sie den ElsterAuthenticator auf Ihrem PC oder konfigurieren Sie ihn als Dienst
                        </li>
                        <li>Klicken Sie auf die Schaltfläche "Weiter mit ElsterAuthenticator"</li>
                      </ol>

                      <div className="bg-gray-100 border border-gray-300 rounded p-4">
                        <p className="text-sm font-semibold text-gray-700 mb-1">💬 Hinweis</p>
                        <p className="text-sm text-gray-700">
                          Falls Sie die Fehlermeldung "Fehler bei Aufruf des ElsterAuthenticators" erhalten,
                          installieren Sie bitte die neueste Version des ElsterAuthenticators.
                        </p>
                      </div>

                      <button className="w-full py-3 bg-[#0066CC] text-white rounded hover:bg-[#0052A3] transition-colors font-medium">
                        Weiter mit ElsterAuthenticator
                      </button>

                      <div className="pt-4 border-t border-gray-200 space-y-2">
                        <a href="#" className="text-sm text-[#0066CC] hover:underline block">
                          Sicherheitsstick verloren?
                        </a>
                        <a href="#" className="text-sm text-[#0066CC] hover:underline block">
                          Passwort vergessen?
                        </a>
                      </div>

                      <div className="pt-4 border-t border-gray-200 flex items-center justify-center">
                        <button
                          onClick={handleSkipLogin}
                          className="text-[#0066CC] hover:text-[#0052A3] underline font-medium text-sm"
                        >
                          Ohne {entityType === 'company' ? 'Unternehmenskonto' : 'Organisationskonto'} fortfahren
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {selectedLoginMethod === 'security-stick' && (
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Signaturkarte</h2>

                    <div className="space-y-4">
                      <p className="text-gray-700">
                        Verwenden Sie den ElsterAuthenticator, um sich mit der Signaturkarte in ELSTER anzumelden.
                      </p>

                      <ol className="list-decimal list-inside space-y-2 text-gray-700">
                        <li>
                          Installieren Sie den ElsterAuthenticator{' '}
                          <a href="#" className="text-[#0066CC] hover:underline">
                            (Herunterladen)
                          </a>
                        </li>
                        <li>
                          Starten Sie den ElsterAuthenticator auf Ihrem PC oder konfigurieren Sie ihn als Dienst
                        </li>
                        <li>Klicken Sie auf die Schaltfläche "Weiter mit ElsterAuthenticator"</li>
                      </ol>

                      <div className="bg-gray-100 border border-gray-300 rounded p-4">
                        <p className="text-sm font-semibold text-gray-700 mb-1">💬 Hinweis</p>
                        <p className="text-sm text-gray-700">
                          Falls Sie die Fehlermeldung "Fehler bei Aufruf des ElsterAuthenticators" erhalten,
                          installieren Sie bitte die neueste Version des ElsterAuthenticators.
                        </p>
                      </div>

                      <button className="w-full py-3 bg-[#0066CC] text-white rounded hover:bg-[#0052A3] transition-colors font-medium">
                        Weiter mit ElsterAuthenticator
                      </button>

                      <div className="pt-4 border-t border-gray-200 space-y-2">
                        <a href="#" className="text-sm text-[#0066CC] hover:underline block">
                          Signaturkarte verloren?
                        </a>
                      </div>

                      <div className="pt-4 border-t border-gray-200 flex items-center justify-center">
                        <button
                          onClick={handleSkipLogin}
                          className="text-[#0066CC] hover:text-[#0052A3] underline font-medium text-sm"
                        >
                          Ohne {entityType === 'company' ? 'Unternehmenskonto' : 'Organisationskonto'} fortfahren
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right sidebar with help text - hide when logged in or in manual entry */}
              {!companyData && !showManualEntry && (
                <div className="w-72 flex-shrink-0">
                  <div className="bg-white rounded-lg shadow-md p-5">
                    <h3 className="font-bold text-gray-900 mb-3">
                      Wo finde ich meine heruntergeladene Zertifikatsdatei?
                    </h3>
                    <p className="text-sm text-gray-700 leading-relaxed mb-4">
                      Sie können auch nach der abgespeicherten Zertifikatsdatei suchen. Nutzen Sie dazu die Suche
                      Ihres Betriebssystems (z. B. Windows) und geben Sie als Suchbegriff folgendes ein:
                    </p>
                    <p className="text-sm font-mono bg-gray-100 px-3 py-2 rounded border border-gray-300 mb-4">
                      *.pfx
                    </p>
                    <h4 className="font-bold text-gray-900 mb-2 text-sm">Noch keine Zertifikatsdatei?</h4>
                    <p className="text-sm text-gray-700">
                      Hier{' '}
                      <a href="#" className="text-[#0066CC] hover:underline font-medium">
                        Benutzerkonto erstellen
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
          </div>
        </div>
      </div>
      </div>

      {/* Skip Login Warning Modal */}
      {showSkipWarning && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[70]">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Hinweis zur Verifizierung</h2>
              <button
                onClick={() => setShowSkipWarning(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                Ohne das {entityType === 'company' ? 'Unternehmenskonto' : 'Organisationskonto'} wird{' '}
                {entityType === 'company' ? 'das Unternehmen' : 'die Einrichtung'} unverifiziert angelegt. Dies
                führt zu manuellen Prüfungen und somit zu längeren Bearbeitungszeiträumen. Auch die neuen
                KI-Funktionalitäten stehen somit nur eingeschränkt zur Verfügung.
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowSkipWarning(false)}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Zurück zum Login
              </button>
              <button
                onClick={handleConfirmSkip}
                className="flex-1 px-4 py-2.5 bg-[#004A8F] hover:bg-[#003870] text-white rounded-lg transition-all font-medium"
              >
                Trotzdem fortfahren
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
