'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Home,
  FileText,
  Bell,
  User,
  Folder,
  Menu,
  Search,
  ChevronRight,
  Building2,
  Users,
  Landmark,
  Plus,
  X,
  ChevronDown,
  ChevronUp,
  CheckSquare,
  Mail,
  LogOut
} from 'lucide-react'

interface Applicant {
  id: string
  name: string
  type: 'self' | 'company' | 'public_body' | 'third_person'
  details?: string
  initials: string
  applications?: Application[]
  verified?: boolean
}

interface Application {
  id: string
  programName: string
  status: 'draft' | 'submitted' | 'approved' | 'paid' | 'evidence_submitted' | 'completed'
  statusLabel: string
  date: string
  currentStage: number
  stages: string[]
}

type SortOption = 'date-desc' | 'date-asc' | 'name-asc' | 'name-desc' | 'status' | 'due-date'

export default function PortalDashboard() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'roles'>('dashboard')
  const [sidebarExpanded, setSidebarExpanded] = useState(false)
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false)
  const [activeRole, setActiveRole] = useState('Alexander Bauer')
  const [showAddTypeModal, setShowAddTypeModal] = useState(false)
  const [showAddCompany, setShowAddCompany] = useState(false)
  const [showAddThirdPerson, setShowAddThirdPerson] = useState(false)
  const [showAddPublicBody, setShowAddPublicBody] = useState(false)
  const [showCompanyLogin, setShowCompanyLogin] = useState(false)
  const [showPublicBodyLogin, setShowPublicBodyLogin] = useState(false)
  const [showSkipLoginWarning, setShowSkipLoginWarning] = useState(false)
  const [pendingEntityType, setPendingEntityType] = useState<'company' | 'public_body' | null>(null)
  const [tasksSortBy, setTasksSortBy] = useState<SortOption>('due-date')
  const [messagesSortBy, setMessagesSortBy] = useState<SortOption>('date-desc')
  const [newCompany, setNewCompany] = useState({
    name: '',
    legalForm: '',
    seat: ''
  })
  const [newThirdPerson, setNewThirdPerson] = useState({
    name: '',
    dateOfBirth: ''
  })
  const [newPublicBody, setNewPublicBody] = useState({
    name: '',
    type: ''
  })
  const [expandedApplicants, setExpandedApplicants] = useState<Record<string, boolean>>({})
  const [applicationsSortBy, setApplicationsSortBy] = useState<SortOption>('date-desc')
  const [applicants, setApplicants] = useState<Applicant[]>([
    {
      id: '1',
      name: 'Alexander Bauer',
      type: 'self',
      details: 'Privatperson',
      initials: 'AB',
      verified: true,
      applications: [
        {
          id: 'app-1',
          programName: 'KMU-Innovationsförderung 2026',
          status: 'submitted',
          statusLabel: 'In Prüfung',
          date: '15.10.2024',
          currentStage: 1,
          stages: ['Im Entwurf', 'In Prüfung', 'Genehmigt', 'In Auszahlung', 'Nachweise bereitstellen']
        }
      ]
    },
    {
      id: '2',
      name: 'Tech Innovation GmbH',
      type: 'company',
      details: 'GmbH · Berlin',
      initials: 'TI',
      verified: true,
      applications: [
        {
          id: 'app-2',
          programName: 'Digital Innovation',
          status: 'approved',
          statusLabel: 'Genehmigt',
          date: '03.06.2024',
          currentStage: 2,
          stages: ['Im Entwurf', 'In Prüfung', 'Genehmigt', 'In Auszahlung', 'Nachweise bereitstellen']
        },
        {
          id: 'app-3',
          programName: 'Cross Innovation',
          status: 'paid',
          statusLabel: 'In Auszahlung',
          date: '20.08.2024',
          currentStage: 3,
          stages: ['Im Entwurf', 'In Prüfung', 'Genehmigt', 'In Auszahlung', 'Nachweise bereitstellen']
        }
      ]
    },
    {
      id: '3',
      name: 'Green Energy Solutions AG',
      type: 'company',
      details: 'AG · Hamburg',
      initials: 'GE',
      verified: false,
      applications: [
        {
          id: 'app-4',
          programName: 'Nachhaltigkeitsfonds',
          status: 'draft',
          statusLabel: 'Im Entwurf',
          date: '01.11.2024',
          currentStage: 0,
          stages: ['Im Entwurf', 'In Prüfung', 'Genehmigt', 'In Auszahlung', 'Nachweise bereitstellen']
        }
      ]
    }
  ])

  // Load companies from localStorage on mount
  useEffect(() => {
    const storedApplicants = localStorage.getItem('applicants')
    if (storedApplicants) {
      try {
        const parsed = JSON.parse(storedApplicants)
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Convert stored company data to Applicant format
          const newApplicants = parsed.map((item: any) => ({
            id: item.id,
            name: item.name,
            type: item.type,
            details: item.data ? `${item.data.legalForm} · ${item.data.address.city}` : '',
            initials: item.name
              .split(' ')
              .map((word: string) => word[0])
              .join('')
              .toUpperCase()
              .substring(0, 2),
            verified: item.verified,
            applications: []
          }))

          // Add new applicants to existing ones, avoid duplicates
          setApplicants(prev => {
            const existingIds = prev.map(a => a.id)
            const filtered = newApplicants.filter((a: Applicant) => !existingIds.includes(a.id))
            return [...prev, ...filtered]
          })

          // Clear localStorage after loading
          localStorage.removeItem('applicants')
        }
      } catch (error) {
        console.error('Failed to load applicants from localStorage:', error)
      }
    }
  }, [])

  const handleAddCompany = () => {
    if (!newCompany.name || !newCompany.legalForm || !newCompany.seat) {
      alert('Bitte füllen Sie alle Felder aus')
      return
    }

    const initials = newCompany.name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2)

    const newApplicant: Applicant = {
      id: Date.now().toString(),
      name: newCompany.name,
      type: 'company',
      details: `${newCompany.legalForm} · ${newCompany.seat}`,
      initials
    }

    setApplicants([...applicants, newApplicant])
    setNewCompany({ name: '', legalForm: '', seat: '' })
    setShowAddCompany(false)
  }

  const handleAddThirdPerson = () => {
    if (!newThirdPerson.name || !newThirdPerson.dateOfBirth) {
      alert('Bitte füllen Sie alle Felder aus')
      return
    }

    const initials = newThirdPerson.name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2)

    const newApplicant: Applicant = {
      id: Date.now().toString(),
      name: newThirdPerson.name,
      type: 'third_person',
      details: `Geburtsdatum: ${newThirdPerson.dateOfBirth}`,
      initials
    }

    setApplicants([...applicants, newApplicant])
    setNewThirdPerson({ name: '', dateOfBirth: '' })
    setShowAddThirdPerson(false)
  }

  const handleAddPublicBody = () => {
    if (!newPublicBody.name || !newPublicBody.type) {
      alert('Bitte füllen Sie alle Felder aus')
      return
    }

    const initials = newPublicBody.name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2)

    const newApplicant: Applicant = {
      id: Date.now().toString(),
      name: newPublicBody.name,
      type: 'public_body',
      details: newPublicBody.type,
      initials
    }

    setApplicants([...applicants, newApplicant])
    setNewPublicBody({ name: '', type: '' })
    setShowAddPublicBody(false)
  }

  const getApplicantsByType = (type: Applicant['type']) => {
    return applicants.filter(a => a.type === type)
  }

  const toggleApplicant = (applicantId: string) => {
    setExpandedApplicants(prev => ({
      ...prev,
      [applicantId]: !prev[applicantId]
    }))
  }

  const handleDisconnectCompany = (companyId: string) => {
    const company = applicants.find(a => a.id === companyId)
    if (!company) return

    // Check if company has any applications at all
    if (company.applications && company.applications.length > 0) {
      alert('Dieses Unternehmen kann nicht getrennt werden, da noch Anträge vorhanden sind. Bitte schließen Sie alle Anträge ab oder löschen Sie diese.')
      return
    }

    // Confirm disconnect
    if (window.confirm(`Möchten Sie die Verbindung zu "${company.name}" wirklich trennen?`)) {
      setApplicants(applicants.filter(a => a.id !== companyId))
    }
  }

  const getStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'draft':
        return 'bg-gray-100 text-gray-700'
      case 'submitted':
        return 'bg-blue-100 text-blue-700'
      case 'approved':
        return 'bg-green-100 text-green-700'
      case 'paid':
        return 'bg-purple-100 text-purple-700'
      case 'evidence_submitted':
        return 'bg-orange-100 text-orange-700'
      case 'completed':
        return 'bg-emerald-100 text-emerald-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  // Sort functions
  const sortTasks = (tasksArray: typeof tasks) => {
    const sorted = [...tasksArray]
    switch (tasksSortBy) {
      case 'due-date':
        return sorted.sort((a, b) => a.daysLeft - b.daysLeft)
      case 'name-asc':
        return sorted.sort((a, b) => a.title.localeCompare(b.title))
      case 'name-desc':
        return sorted.sort((a, b) => b.title.localeCompare(a.title))
      default:
        return sorted
    }
  }

  const sortMessages = (messagesArray: typeof messages) => {
    const sorted = [...messagesArray]
    switch (messagesSortBy) {
      case 'date-desc':
        return sorted.sort((a, b) => {
          if (a.date === 'Heute') return -1
          if (b.date === 'Heute') return 1
          return new Date(b.date.split('.').reverse().join('-')).getTime() -
                 new Date(a.date.split('.').reverse().join('-')).getTime()
        })
      case 'date-asc':
        return sorted.sort((a, b) => {
          if (a.date === 'Heute') return 1
          if (b.date === 'Heute') return -1
          return new Date(a.date.split('.').reverse().join('-')).getTime() -
                 new Date(b.date.split('.').reverse().join('-')).getTime()
        })
      case 'name-asc':
        return sorted.sort((a, b) => a.title.localeCompare(b.title))
      case 'name-desc':
        return sorted.sort((a, b) => b.title.localeCompare(a.title))
      default:
        return sorted
    }
  }

  const sortApplications = (applicationsArray: Application[]) => {
    const sorted = [...applicationsArray]
    switch (applicationsSortBy) {
      case 'date-desc':
        return sorted.sort((a, b) => {
          return new Date(b.date.split('.').reverse().join('-')).getTime() -
                 new Date(a.date.split('.').reverse().join('-')).getTime()
        })
      case 'date-asc':
        return sorted.sort((a, b) => {
          return new Date(a.date.split('.').reverse().join('-')).getTime() -
                 new Date(b.date.split('.').reverse().join('-')).getTime()
        })
      case 'name-asc':
        return sorted.sort((a, b) => a.programName.localeCompare(b.programName))
      case 'name-desc':
        return sorted.sort((a, b) => b.programName.localeCompare(a.programName))
      case 'status':
        const statusOrder = { 'draft': 1, 'submitted': 2, 'approved': 3, 'paid': 4, 'evidence_submitted': 5, 'completed': 6 }
        return sorted.sort((a, b) => statusOrder[a.status] - statusOrder[b.status])
      default:
        return sorted
    }
  }

  const lanes = [
    {
      type: 'self' as const,
      title: 'Privatperson',
      icon: User,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700'
    },
    {
      type: 'company' as const,
      title: 'Unternehmen',
      icon: Building2,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700',
      showAddButton: true
    },
    {
      type: 'public_body' as const,
      title: 'Öffentliche Einrichtung',
      icon: Landmark,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700'
    },
    {
      type: 'third_person' as const,
      title: 'Dritte Person',
      icon: Users,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700'
    }
  ]

  // Mock data
  const applications = [
    {
      id: 'W2024111242950',
      title: 'IB-Grunderwerbsdarlehen',
      date: '11.02.2024',
      status: 'Verwendungsnachweisprüfung',
      tasks: 2
    }
  ]

  const tasks = [
    {
      id: 1,
      title: 'Dokumente hochladen',
      program: 'IB-Grunderwerbsdarlehen',
      reference: 'W2024111242950',
      dueDate: 'Heute',
      daysLeft: 2
    },
    {
      id: 2,
      title: 'Belege hochladen',
      program: 'IB-Grunderwerbsdarlehen',
      reference: 'W2024111242950',
      dueDate: 'Gestern',
      daysLeft: 6
    },
    {
      id: 3,
      title: 'Belege hochladen',
      program: 'IB-Grunderwerbsdarlehen',
      reference: 'W2024111242950',
      dueDate: 'Gestern',
      daysLeft: 7
    }
  ]

  const messages = [
    {
      id: 1,
      title: 'Jahresendbescheinigung 2024',
      program: 'Digital Innovation',
      reference: 'W2024111243719Z',
      date: 'Heute',
      hasAttachment: true,
      attachmentName: 'Jahresenbes...'
    },
    {
      id: 2,
      title: 'Bewilligung des Antrags',
      program: 'Cross Innovation',
      reference: 'W2024111242950',
      date: '03.06.2024',
      hasAttachment: true,
      attachmentName: 'Bestaetigungs...'
    },
    {
      id: 3,
      title: 'Eingangsbestätigung',
      program: 'Digital Innovation',
      reference: 'W2024111243719Z',
      date: '18.05.2024',
      hasAttachment: true,
      attachmentNames: ['Antragsüber...', 'Bestaetigungs...']
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#004A8F] via-[#0066B3] to-[#0088CC] flex">
      {/* Expandable Sidebar */}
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
          onClick={() => setShowRoleSwitcher(!showRoleSwitcher)}
          className={`${sidebarExpanded ? 'mx-4 justify-start px-4' : 'mx-auto flex-col'} flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-all hover:bg-gray-100 py-2.5 rounded-lg group mt-2 relative`}
        >
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
            <span className="text-xs font-bold text-white">AB</span>
          </div>
          {sidebarExpanded ? (
            <div className="flex flex-col items-start flex-1">
              <span className="text-sm font-medium text-gray-900">{activeRole}</span>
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
            onClick={() => setCurrentView('dashboard')}
            className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 ${currentView === 'dashboard' ? 'text-gray-900 bg-gray-100 shadow-sm' : 'text-gray-600 hover:text-gray-900'} transition-all p-2.5 rounded-lg hover:bg-gray-100`}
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

          <button
            onClick={() => setCurrentView('roles')}
            className={`${sidebarExpanded ? 'justify-start px-4' : 'justify-center'} w-full flex items-center gap-3 ${currentView === 'roles' ? 'text-gray-900 bg-gray-100 shadow-sm' : 'text-gray-600 hover:text-gray-900'} transition-all p-2.5 rounded-lg hover:bg-gray-100`}
          >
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
        {/* Header */}
        <header className="px-12 py-5 flex items-center justify-between flex-shrink-0 border-b border-white/10">
          <div className="flex items-center space-x-2">
            <Home className="h-5 w-5 text-white/90" />
            <span className="text-sm text-white/90 font-medium">Übersicht</span>
          </div>

          <div className="relative w-96">
            <input
              type="text"
              placeholder="Suchbegriff eingeben..."
              className="w-full px-4 py-2 pr-10 text-sm rounded-lg border border-gray-200 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#004A8F] transition-all"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 px-12 py-5 overflow-hidden flex flex-col">
          <h1 className="text-3xl font-bold text-white mb-4 drop-shadow-sm">
            {currentView === 'dashboard' ? 'Übersicht' : 'Workspace'}
          </h1>

          {/* Dashboard View */}
          {currentView === 'dashboard' && (
            <>
              {/* Meine Anträge Section */}
          <div className="mb-4 flex-shrink-0">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold text-white drop-shadow-sm">Meine Anträge</h2>
              <Link href="/portal/applications" className="text-white/90 hover:text-white text-sm font-medium flex items-center transition-all group">
                Alle anzeigen
                <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Application Cards */}
              {applications.map((app) => (
                <div key={app.id} className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-5 hover:shadow-xl hover:scale-[1.01] transition-all cursor-pointer border border-white/20">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-base font-bold text-gray-900 mb-1">{app.title}</h3>
                        <p className="text-sm text-gray-500">{app.id} · {app.date}</p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-gray-400 flex-shrink-0" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide font-medium">Status</p>
                        <p className="text-sm font-semibold text-[#004A8F]">{app.status}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide font-medium">Aufgaben</p>
                        <p className="text-4xl font-bold text-[#004A8F]">{app.tasks}</p>
                      </div>
                    </div>
                  </div>
                ))}

              {/* Neuen Förderantrag stellen Card */}
              <Link href="/portal/new-application">
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-5 hover:shadow-xl hover:scale-[1.01] transition-all cursor-pointer border border-white/20 flex flex-col items-center justify-center h-full min-h-[200px]">
                  <div className="w-16 h-16 bg-[#004A8F] rounded-full flex items-center justify-center mb-4">
                    <Plus className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 text-center">Neuen Förderantrag stellen</h3>
                </div>
              </Link>

              {/* Aktuelle Förderungen Widget */}
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-5 flex flex-col border border-white/20">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-bold text-gray-900">Aktuelle Förderungen</h3>
                  <button className="text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded-lg">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </button>
                </div>

                <p className="text-sm text-gray-500 mb-3">Für Unternehmen</p>

                <div className="flex items-center justify-center flex-1">
                  <svg className="w-20 h-20 opacity-80" viewBox="0 0 200 150">
                    <circle cx="70" cy="100" r="30" fill="#FFE5CC" />
                    <rect x="55" y="100" width="30" height="40" fill="#4A90E2" />
                    <circle cx="65" cy="80" r="15" fill="#FFD4A3" />
                    <circle cx="140" cy="100" r="30" fill="#FFE5CC" />
                    <rect x="125" y="100" width="30" height="40" fill="#4A90E2" />
                    <circle cx="135" cy="80" r="15" fill="#FFD4A3" />
                    <rect x="90" y="90" width="20" height="30" fill="#4A90E2" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Aufgaben and Nachrichten Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 overflow-hidden mb-4">
            {/* Aufgaben Section */}
            <div className="flex flex-col h-full">
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden flex flex-col h-full border border-white/20">
                <div className="flex items-center justify-between p-5 pb-4 flex-shrink-0 border-b border-gray-100">
                  <h2 className="text-xl font-bold text-gray-900">Aufgaben</h2>
                  <select
                    value={tasksSortBy}
                    onChange={(e) => setTasksSortBy(e.target.value as SortOption)}
                    className="text-sm border border-gray-200 bg-gray-50 text-gray-900 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#004A8F]/20 focus:border-[#004A8F] transition-all cursor-pointer hover:border-gray-300"
                  >
                    <option value="due-date">Fälligkeitsdatum</option>
                    <option value="name-asc">Name (A-Z)</option>
                    <option value="name-desc">Name (Z-A)</option>
                  </select>
                </div>

                <div className="divide-y divide-gray-200 flex-1 overflow-y-auto">
                  {sortTasks(tasks).map((task) => (
                    <div key={task.id} className="p-5 hover:bg-blue-50/50 transition-all cursor-pointer group">
                      <div className="flex items-start justify-between mb-2.5">
                        <div className="flex items-start space-x-3 flex-1">
                          <div className="w-2 h-2 bg-[#004A8F] rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform"></div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-gray-900 text-base mb-1">{task.title}</h4>
                            <p className="text-sm text-gray-500">{task.program} · {task.reference}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end ml-4 flex-shrink-0">
                          <p className="text-sm text-gray-500 mb-1">{task.dueDate}</p>
                          <ChevronRight className="h-4 w-4 text-gray-400 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>

                      <div className="ml-5">
                        <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg font-medium">
                          Fällig in {task.daysLeft} Tagen
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 border-t border-gray-100 flex-shrink-0 bg-gray-50/50">
                  <button className="w-full py-2.5 text-center text-[#004A8F] hover:bg-white rounded-lg text-sm font-semibold transition-all hover:shadow-sm">
                    Alle anzeigen
                  </button>
                </div>
              </div>
            </div>

            {/* Nachrichten Section */}
            <div className="flex flex-col h-full">
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden flex flex-col h-full border border-white/20">
                <div className="flex items-center justify-between p-5 pb-4 flex-shrink-0 border-b border-gray-100">
                  <h2 className="text-xl font-bold text-gray-900">Nachrichten</h2>
                  <select
                    value={messagesSortBy}
                    onChange={(e) => setMessagesSortBy(e.target.value as SortOption)}
                    className="text-sm border border-gray-200 bg-gray-50 text-gray-900 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#004A8F]/20 focus:border-[#004A8F] transition-all cursor-pointer hover:border-gray-300"
                  >
                    <option value="date-desc">Neueste zuerst</option>
                    <option value="date-asc">Älteste zuerst</option>
                    <option value="name-asc">Titel (A-Z)</option>
                    <option value="name-desc">Titel (Z-A)</option>
                  </select>
                </div>

                <div className="divide-y divide-gray-200 flex-1 overflow-y-auto">
                  {sortMessages(messages).map((message) => (
                    <div key={message.id} className="p-5 hover:bg-blue-50/50 transition-all cursor-pointer group">
                      <div className="flex items-start justify-between mb-2.5">
                        <div className="flex items-start space-x-3 flex-1">
                          <div className="w-2 h-2 bg-[#004A8F] rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform"></div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-gray-900 text-base mb-1">{message.title}</h4>
                            <p className="text-sm text-gray-500">{message.program} · {message.reference}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end ml-4 flex-shrink-0">
                          <p className="text-sm text-gray-500 mb-1">{message.date}</p>
                          <ChevronRight className="h-4 w-4 text-gray-400 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>

                      {message.hasAttachment && (
                        <div className="ml-5 flex items-center gap-2 flex-wrap">
                          {message.attachmentNames ? (
                            <>
                              <span className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg font-medium">
                                📎 {message.attachmentNames[0]}
                              </span>
                              <span className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg font-medium">
                                📎 {message.attachmentNames[1]}
                              </span>
                            </>
                          ) : (
                            <span className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg font-medium">
                              📎 {message.attachmentName}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="p-4 border-t border-gray-100 flex-shrink-0 bg-gray-50/50">
                  <button className="w-full py-2.5 text-center text-[#004A8F] hover:bg-white rounded-lg text-sm font-semibold transition-all hover:shadow-sm">
                    Alle anzeigen
                  </button>
                </div>
              </div>
            </div>
          </div>

              {/* Footer */}
              <div className="pt-4 border-t border-white/10 flex-shrink-0">
                <div className="flex items-center justify-between text-sm text-white/70">
                  <div className="flex items-center gap-4">
                    <Link href="/impressum" className="hover:text-white transition-colors font-medium">
                      Impressum
                    </Link>
                    {currentView === 'roles' && (
                      <select
                        value={applicationsSortBy}
                        onChange={(e) => setApplicationsSortBy(e.target.value as SortOption)}
                        className="text-[11px] border-0 bg-transparent text-white/70 px-1 py-0.5 focus:outline-none transition-all cursor-pointer hover:text-white"
                      >
                        <option value="date-desc">Neueste zuerst</option>
                        <option value="date-asc">Älteste zuerst</option>
                        <option value="name-asc">Programmname (A-Z)</option>
                        <option value="name-desc">Programmname (Z-A)</option>
                        <option value="status">Nach Status</option>
                      </select>
                    )}
                  </div>
                  <p className="font-medium">© 2025 Demo IB, Frankfurt am Main</p>
                </div>
              </div>
            </>
          )}

          {/* Workspace View */}
          {currentView === 'roles' && (
            <div className="space-y-6 flex-1 overflow-y-auto pb-4">
              {/* Privatperson Section - Always shown, only one person */}
              {(() => {
                const privatperson = getApplicantsByType('self')[0]
                const lane = lanes.find(l => l.type === 'self')

                return privatperson && lane ? (
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden">
                    {/* Section Header */}
                    <div className="px-6 py-4 border-b border-gray-200">
                      <h3 className="text-lg font-bold text-gray-900">Privatperson</h3>
                      <p className="text-sm text-gray-600">Ihr persönlicher Workspace</p>
                    </div>

                    {/* Applicant Card */}
                    <div className="p-6">
                      <div
                        className="flex items-center justify-between mb-6 cursor-pointer hover:bg-gray-50 -mx-3 px-3 py-2 rounded-lg transition-colors"
                        onClick={() => toggleApplicant(privatperson.id)}
                      >
                        <div className="flex items-center space-x-4 flex-1">
                          <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${lane.color} flex items-center justify-center shadow-sm flex-shrink-0`}>
                            <span className="text-xl font-bold text-white">{privatperson.initials}</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="text-lg font-bold text-gray-900">{privatperson.name}</h4>
                              {privatperson.verified ? (
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                                  Verifiziert
                                </span>
                              ) : (
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800">
                                  Nicht verifiziert
                                </span>
                              )}
                            </div>
                            {privatperson.details && (
                              <p className="text-sm text-gray-600">{privatperson.details}</p>
                            )}
                          </div>

                          {/* Quick Stats */}
                          <div className="flex items-center gap-3 mr-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-gray-900">
                                {privatperson.applications?.length || 0}
                              </div>
                              <div className="text-xs text-gray-500">Anträge</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-gray-900">
                                {tasks.length}
                              </div>
                              <div className="text-xs text-gray-500">Aufgaben</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {expandedApplicants[privatperson.id] ? (
                            <ChevronUp className="w-5 h-5 text-gray-600" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-600" />
                          )}
                        </div>
                      </div>

                      {/* Applications */}
                      {expandedApplicants[privatperson.id] && privatperson.applications && privatperson.applications.length > 0 ? (
                        <div className="space-y-4 mt-4">
                          {sortApplications(privatperson.applications).map((app) => (
                            <div key={app.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-all bg-white">
                              <div className="flex items-start justify-between gap-6">
                                {/* Left side: Timeline */}
                                <div className="w-3/4">
                                  <div className="mb-4">
                                    <h5 className="font-bold text-gray-900 text-base mb-1">{app.programName}</h5>
                                    <p className="text-xs text-gray-500">Erstellt am {app.date}</p>
                                  </div>

                                  {/* Timeline */}
                                  <div className="mt-4">
                                    <div className="relative">
                                      {/* Dots */}
                                      <div className="flex justify-between items-center relative">
                                        {app.stages.map((stage, index) => (
                                          <div key={index} className="flex flex-col items-center relative z-10">
                                            <div className={`w-3 h-3 rounded-full ${index <= app.currentStage ? 'bg-[#004A8F]' : 'bg-gray-300'}`}></div>
                                            <span className={`text-xs mt-2 text-center ${index <= app.currentStage ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                                              {stage}
                                            </span>
                                          </div>
                                        ))}
                                        {/* Connecting line */}
                                        <div className="absolute top-[6px] left-0 right-0 h-0.5 bg-gray-300 -z-0"></div>
                                        <div
                                          className="absolute top-[6px] left-0 h-0.5 bg-[#004A8F] -z-0 transition-all"
                                          style={{ width: `${(app.currentStage / (app.stages.length - 1)) * 100}%` }}
                                        ></div>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Right side: Action buttons */}
                                <div className="flex flex-col gap-2 flex-shrink-0">
                                  {app.status === 'draft' && (
                                    <button className="px-4 py-2 bg-[#004A8F] text-white rounded-lg hover:bg-[#003870] transition-colors text-sm font-medium whitespace-nowrap">
                                      Antrag fortsetzen
                                    </button>
                                  )}
                                  <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium whitespace-nowrap">
                                    Details
                                  </button>
                                  <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium whitespace-nowrap">
                                    Antrag archivieren
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                ) : null
              })()}

              {/* Unternehmen Section - Multiple companies */}
              {(() => {
                const companies = getApplicantsByType('company')
                const lane = lanes.find(l => l.type === 'company')

                return companies.length > 0 && lane ? (
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden">
                    {/* Section Header */}
                    <div className="px-6 py-4 border-b border-gray-200">
                      <h3 className="text-lg font-bold text-gray-900">Unternehmen</h3>
                      <p className="text-sm text-gray-600">{companies.length} {companies.length === 1 ? 'Unternehmen' : 'Unternehmen'}</p>
                    </div>

                    {/* Companies List */}
                    <div className="divide-y divide-gray-200">
                      {companies.map((company) => (
                        <div key={company.id} className="p-6">
                          <div
                            className="flex items-center justify-between mb-6 cursor-pointer hover:bg-gray-50 -mx-3 px-3 py-2 rounded-lg transition-colors"
                            onClick={() => toggleApplicant(company.id)}
                          >
                            <div className="flex items-center space-x-4 flex-1">
                              <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${lane.color} flex items-center justify-center shadow-sm flex-shrink-0`}>
                                <span className="text-xl font-bold text-white">{company.initials}</span>
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <h4 className="text-lg font-bold text-gray-900">{company.name}</h4>
                                  {company.verified ? (
                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                                      Verifiziert
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800">
                                      Nicht verifiziert
                                    </span>
                                  )}
                                </div>
                                {company.details && (
                                  <p className="text-sm text-gray-600">{company.details}</p>
                                )}
                              </div>

                              {/* Quick Stats and Actions */}
                              <div className="flex items-center gap-4">
                                <div className="text-center">
                                  <div className="text-2xl font-bold text-gray-900">
                                    {company.applications?.length || 0}
                                  </div>
                                  <div className="text-xs text-gray-500">Anträge</div>
                                </div>
                                <div className="text-center">
                                  <div className="text-2xl font-bold text-gray-900">
                                    {tasks.length}
                                  </div>
                                  <div className="text-xs text-gray-500">Aufgaben</div>
                                </div>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    // TODO: Show account details
                                  }}
                                  className="px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors border border-gray-300"
                                >
                                  Kontodetails
                                </button>
                                {company.verified && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      handleDisconnectCompany(company.id)
                                    }}
                                    className="px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-200"
                                    title="Konto trennen"
                                  >
                                    Konto trennen
                                  </button>
                                )}
                                {expandedApplicants[company.id] ? (
                                  <ChevronUp className="w-5 h-5 text-gray-600" />
                                ) : (
                                  <ChevronDown className="w-5 h-5 text-gray-600" />
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Applications */}
                          {expandedApplicants[company.id] && company.applications && company.applications.length > 0 ? (
                            <div className="space-y-4 mt-4">
                              {sortApplications(company.applications).map((app) => (
                                <div key={app.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-all bg-white">
                                  <div className="flex items-start justify-between gap-6">
                                    {/* Left side: Timeline */}
                                    <div className="w-3/4">
                                      <div className="mb-4">
                                        <h5 className="font-bold text-gray-900 text-base mb-1">{app.programName}</h5>
                                        <p className="text-xs text-gray-500">Erstellt am {app.date}</p>
                                      </div>

                                      {/* Timeline */}
                                      <div className="mt-4">
                                        <div className="relative">
                                          {/* Dots */}
                                          <div className="flex justify-between items-center relative">
                                            {app.stages.map((stage, index) => (
                                              <div key={index} className="flex flex-col items-center relative z-10">
                                                <div className={`w-3 h-3 rounded-full ${index <= app.currentStage ? 'bg-[#004A8F]' : 'bg-gray-300'}`}></div>
                                                <span className={`text-xs mt-2 text-center ${index <= app.currentStage ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                                                  {stage}
                                                </span>
                                              </div>
                                            ))}
                                            {/* Connecting line */}
                                            <div className="absolute top-[6px] left-0 right-0 h-0.5 bg-gray-300 -z-0"></div>
                                            <div
                                              className="absolute top-[6px] left-0 h-0.5 bg-[#004A8F] -z-0 transition-all"
                                              style={{ width: `${(app.currentStage / (app.stages.length - 1)) * 100}%` }}
                                            ></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Right side: Action buttons */}
                                    <div className="flex flex-col gap-2 flex-shrink-0">
                                      {app.status === 'draft' && (
                                        <button className="px-4 py-2 bg-[#004A8F] text-white rounded-lg hover:bg-[#003870] transition-colors text-sm font-medium whitespace-nowrap">
                                          Antrag fortsetzen
                                        </button>
                                      )}
                                      <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium whitespace-nowrap">
                                        Details
                                      </button>
                                      <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium whitespace-nowrap">
                                        Antrag archivieren
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null
              })()}

              {/* Add Button */}
              <div className="flex justify-center">
                <button
                  onClick={() => setShowAddTypeModal(true)}
                  className="flex items-center space-x-2 px-6 py-3 bg-white/95 backdrop-blur-sm border-2 border-dashed border-gray-300 hover:border-[#004A8F] text-gray-700 hover:text-[#004A8F] rounded-xl transition-all font-medium shadow-sm hover:shadow-md"
                >
                  <Plus className="w-5 h-5" />
                  <span>Hinzufügen</span>
                </button>
              </div>

              {/* Öffentliche Einrichtung Section - Only shown if added */}
              {(() => {
                const publicBodies = getApplicantsByType('public_body')
                const lane = lanes.find(l => l.type === 'public_body')

                return publicBodies.length > 0 && lane ? (
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden">
                    {/* Section Header */}
                    <div className="px-6 py-4 border-b border-gray-200">
                      <h3 className="text-lg font-bold text-gray-900">Öffentliche Einrichtung</h3>
                      <p className="text-sm text-gray-600">{publicBodies.length} {publicBodies.length === 1 ? 'Einrichtung' : 'Einrichtungen'}</p>
                    </div>

                    {/* Public Bodies List */}
                    <div className="divide-y divide-gray-200">
                      {publicBodies.map((publicBody) => (
                        <div key={publicBody.id} className="p-6">
                          <div
                            className="flex items-center justify-between mb-6 cursor-pointer hover:bg-gray-50 -mx-3 px-3 py-2 rounded-lg transition-colors"
                            onClick={() => toggleApplicant(publicBody.id)}
                          >
                            <div className="flex items-center space-x-4">
                              <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${lane.color} flex items-center justify-center shadow-sm flex-shrink-0`}>
                                <span className="text-xl font-bold text-white">{publicBody.initials}</span>
                              </div>
                              <div>
                                <h4 className="text-lg font-bold text-gray-900">{publicBody.name}</h4>
                                {publicBody.details && (
                                  <p className="text-sm text-gray-600">{publicBody.details}</p>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {publicBody.applications && publicBody.applications.length > 0 && (
                                <span className="text-sm text-gray-600">
                                  Anträge ({publicBody.applications.length})
                                </span>
                              )}
                              {expandedApplicants[publicBody.id] ? (
                                <ChevronUp className="w-5 h-5 text-gray-600" />
                              ) : (
                                <ChevronDown className="w-5 h-5 text-gray-600" />
                              )}
                            </div>
                          </div>

                          {/* Applications */}
                          {expandedApplicants[publicBody.id] && publicBody.applications && publicBody.applications.length > 0 ? (
                            <div className="space-y-4 mt-4">
                              {sortApplications(publicBody.applications).map((app) => (
                                <div key={app.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-all bg-white">
                                  <div className="flex items-start justify-between gap-6">
                                    {/* Left side: Timeline */}
                                    <div className="w-3/4">
                                      <div className="mb-4">
                                        <h5 className="font-bold text-gray-900 text-base mb-1">{app.programName}</h5>
                                        <p className="text-xs text-gray-500">Erstellt am {app.date}</p>
                                      </div>

                                      {/* Timeline */}
                                      <div className="mt-4">
                                        <div className="relative">
                                          {/* Dots */}
                                          <div className="flex justify-between items-center relative">
                                            {app.stages.map((stage, index) => (
                                              <div key={index} className="flex flex-col items-center relative z-10">
                                                <div className={`w-3 h-3 rounded-full ${index <= app.currentStage ? 'bg-[#004A8F]' : 'bg-gray-300'}`}></div>
                                                <span className={`text-xs mt-2 text-center ${index <= app.currentStage ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                                                  {stage}
                                                </span>
                                              </div>
                                            ))}
                                            {/* Connecting line */}
                                            <div className="absolute top-[6px] left-0 right-0 h-0.5 bg-gray-300 -z-0"></div>
                                            <div
                                              className="absolute top-[6px] left-0 h-0.5 bg-[#004A8F] -z-0 transition-all"
                                              style={{ width: `${(app.currentStage / (app.stages.length - 1)) * 100}%` }}
                                            ></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Right side: Action buttons */}
                                    <div className="flex flex-col gap-2 flex-shrink-0">
                                      {app.status === 'draft' && (
                                        <button className="px-4 py-2 bg-[#004A8F] text-white rounded-lg hover:bg-[#003870] transition-colors text-sm font-medium whitespace-nowrap">
                                          Antrag fortsetzen
                                        </button>
                                      )}
                                      <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium whitespace-nowrap">
                                        Details
                                      </button>
                                      <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium whitespace-nowrap">
                                        Antrag archivieren
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null
              })()}

              {/* Dritte Person Section - Only shown if added */}
              {(() => {
                const thirdPersons = getApplicantsByType('third_person')
                const lane = lanes.find(l => l.type === 'third_person')

                return thirdPersons.length > 0 && lane ? (
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden">
                    {/* Section Header */}
                    <div className="px-6 py-4 border-b border-gray-200">
                      <h3 className="text-lg font-bold text-gray-900">Dritte Person</h3>
                      <p className="text-sm text-gray-600">{thirdPersons.length} {thirdPersons.length === 1 ? 'Person' : 'Personen'}</p>
                    </div>

                    {/* Third Persons List */}
                    <div className="divide-y divide-gray-200">
                      {thirdPersons.map((person) => (
                        <div key={person.id} className="p-6">
                          <div
                            className="flex items-center justify-between mb-6 cursor-pointer hover:bg-gray-50 -mx-3 px-3 py-2 rounded-lg transition-colors"
                            onClick={() => toggleApplicant(person.id)}
                          >
                            <div className="flex items-center space-x-4">
                              <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${lane.color} flex items-center justify-center shadow-sm flex-shrink-0`}>
                                <span className="text-xl font-bold text-white">{person.initials}</span>
                              </div>
                              <div>
                                <h4 className="text-lg font-bold text-gray-900">{person.name}</h4>
                                {person.details && (
                                  <p className="text-sm text-gray-600">{person.details}</p>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {person.applications && person.applications.length > 0 && (
                                <span className="text-sm text-gray-600">
                                  Anträge ({person.applications.length})
                                </span>
                              )}
                              {expandedApplicants[person.id] ? (
                                <ChevronUp className="w-5 h-5 text-gray-600" />
                              ) : (
                                <ChevronDown className="w-5 h-5 text-gray-600" />
                              )}
                            </div>
                          </div>

                          {/* Applications */}
                          {expandedApplicants[person.id] && person.applications && person.applications.length > 0 ? (
                            <div className="space-y-4 mt-4">
                              {sortApplications(person.applications).map((app) => (
                                <div key={app.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-all bg-white">
                                  <div className="flex items-start justify-between gap-6">
                                    {/* Left side: Timeline */}
                                    <div className="w-3/4">
                                      <div className="mb-4">
                                        <h5 className="font-bold text-gray-900 text-base mb-1">{app.programName}</h5>
                                        <p className="text-xs text-gray-500">Erstellt am {app.date}</p>
                                      </div>

                                      {/* Timeline */}
                                      <div className="mt-4">
                                        <div className="relative">
                                          {/* Dots */}
                                          <div className="flex justify-between items-center relative">
                                            {app.stages.map((stage, index) => (
                                              <div key={index} className="flex flex-col items-center relative z-10">
                                                <div className={`w-3 h-3 rounded-full ${index <= app.currentStage ? 'bg-[#004A8F]' : 'bg-gray-300'}`}></div>
                                                <span className={`text-xs mt-2 text-center ${index <= app.currentStage ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                                                  {stage}
                                                </span>
                                              </div>
                                            ))}
                                            {/* Connecting line */}
                                            <div className="absolute top-[6px] left-0 right-0 h-0.5 bg-gray-300 -z-0"></div>
                                            <div
                                              className="absolute top-[6px] left-0 h-0.5 bg-[#004A8F] -z-0 transition-all"
                                              style={{ width: `${(app.currentStage / (app.stages.length - 1)) * 100}%` }}
                                            ></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Right side: Action buttons */}
                                    <div className="flex flex-col gap-2 flex-shrink-0">
                                      {app.status === 'draft' && (
                                        <button className="px-4 py-2 bg-[#004A8F] text-white rounded-lg hover:bg-[#003870] transition-colors text-sm font-medium whitespace-nowrap">
                                          Antrag fortsetzen
                                        </button>
                                      )}
                                      <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium whitespace-nowrap">
                                        Details
                                      </button>
                                      <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium whitespace-nowrap">
                                        Antrag archivieren
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null
              })()}
            </div>
          )}
        </div>
      </div>

      {/* Role Switcher Modal */}
      {showRoleSwitcher && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[60]" onClick={() => setShowRoleSwitcher(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Rolle wechseln</h2>
              <button
                onClick={() => setShowRoleSwitcher(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-4">Aktive Rolle:</p>

            {/* Active Role */}
            <div className="mb-6 p-4 border-2 border-[#004A8F] rounded-xl bg-blue-50">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-white">AB</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Alexander Bauer</h3>
                  <p className="text-sm text-gray-500">Privatperson</p>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-4">Andere Rollen:</p>

            {/* Other Roles */}
            <div className="space-y-3 mb-6">
              {applicants.filter(a => a.name !== activeRole).map((applicant) => {
                const lane = lanes.find(l => l.type === applicant.type)
                return (
                  <button
                    key={applicant.id}
                    onClick={() => {
                      setActiveRole(applicant.name)
                      setShowRoleSwitcher(false)
                    }}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl hover:border-[#004A8F] hover:bg-blue-50 transition-all text-left group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${lane?.color} flex items-center justify-center`}>
                        <span className="text-sm font-bold text-white">{applicant.initials}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{applicant.name}</h3>
                        <p className="text-sm text-gray-500">{applicant.details}</p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Add New Button */}
            <button
              onClick={() => {
                setShowRoleSwitcher(false)
                setShowAddTypeModal(true)
              }}
              className="w-full p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-[#004A8F] hover:bg-blue-50 transition-all text-center group"
            >
              <div className="flex items-center justify-center space-x-2">
                <Plus className="w-5 h-5 text-[#004A8F]" />
                <span className="font-semibold text-[#004A8F]">Neue Rolle hinzufügen</span>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Add Type Selection Modal */}
      {showAddTypeModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[60]">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Antragsteller hinzufügen</h2>
              <button
                onClick={() => setShowAddTypeModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-4">Wählen Sie die Art des Antragstellers aus:</p>

            <div className="space-y-3">
              <Link
                href="/portal/add-entity?type=company"
                className="w-full p-4 border-2 border-gray-200 rounded-xl hover:border-[#004A8F] hover:bg-blue-50 transition-all text-left group block"
              >
                <div>
                  <h3 className="font-semibold text-gray-900">Unternehmen</h3>
                  <p className="text-sm text-gray-500">Firma, GmbH, AG, etc.</p>
                </div>
              </Link>

              <Link
                href="/portal/add-entity?type=third_person"
                className="w-full p-4 border-2 border-gray-200 rounded-xl hover:border-[#004A8F] hover:bg-blue-50 transition-all text-left group block"
              >
                <div>
                  <h3 className="font-semibold text-gray-900">Dritte Person</h3>
                  <p className="text-sm text-gray-500">Für eine andere Person antragen</p>
                </div>
              </Link>

              <Link
                href="/portal/add-entity?type=public_body"
                className="w-full p-4 border-2 border-gray-200 rounded-xl hover:border-[#004A8F] hover:bg-blue-50 transition-all text-left group block"
              >
                <div>
                  <h3 className="font-semibold text-gray-900">Öffentliche Einrichtung</h3>
                  <p className="text-sm text-gray-500">Behörde, Universität, etc.</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Add Company Modal */}
      {showAddCompany && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[60]">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Unternehmen hinzufügen</h2>
              <button
                onClick={() => setShowAddCompany(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Unternehmensname *
                </label>
                <input
                  type="text"
                  value={newCompany.name}
                  onChange={(e) => setNewCompany({ ...newCompany, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                  placeholder="z.B. Digital Services UG"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Rechtsform *
                </label>
                <input
                  type="text"
                  value={newCompany.legalForm}
                  onChange={(e) => setNewCompany({ ...newCompany, legalForm: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                  placeholder="z.B. UG (haftungsbeschränkt)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sitz *
                </label>
                <input
                  type="text"
                  value={newCompany.seat}
                  onChange={(e) => setNewCompany({ ...newCompany, seat: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                  placeholder="z.B. München"
                />
              </div>
            </div>

            <div className="flex items-center space-x-3 mt-6">
              <button
                onClick={() => setShowAddCompany(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Abbrechen
              </button>
              <button
                onClick={handleAddCompany}
                className="flex-1 px-4 py-2 bg-[#004A8F] hover:bg-[#003870] text-white rounded-lg transition-all font-medium"
              >
                Hinzufügen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Third Person Modal */}
      {showAddThirdPerson && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[60]">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Dritte Person hinzufügen</h2>
              <button
                onClick={() => setShowAddThirdPerson(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Vollständiger Name *
                </label>
                <input
                  type="text"
                  value={newThirdPerson.name}
                  onChange={(e) => setNewThirdPerson({ ...newThirdPerson, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                  placeholder="z.B. Max Mustermann"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Geburtsdatum *
                </label>
                <input
                  type="date"
                  value={newThirdPerson.dateOfBirth}
                  onChange={(e) => setNewThirdPerson({ ...newThirdPerson, dateOfBirth: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center space-x-3 mt-6">
              <button
                onClick={() => setShowAddThirdPerson(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Abbrechen
              </button>
              <button
                onClick={handleAddThirdPerson}
                className="flex-1 px-4 py-2 bg-[#004A8F] hover:bg-[#003870] text-white rounded-lg transition-all font-medium"
              >
                Hinzufügen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Public Body Modal */}
      {showAddPublicBody && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[60]">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Öffentliche Einrichtung hinzufügen</h2>
              <button
                onClick={() => setShowAddPublicBody(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name der Einrichtung *
                </label>
                <input
                  type="text"
                  value={newPublicBody.name}
                  onChange={(e) => setNewPublicBody({ ...newPublicBody, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                  placeholder="z.B. Universität München"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Art der Einrichtung *
                </label>
                <input
                  type="text"
                  value={newPublicBody.type}
                  onChange={(e) => setNewPublicBody({ ...newPublicBody, type: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                  placeholder="z.B. Universität, Behörde, etc."
                />
              </div>
            </div>

            <div className="flex items-center space-x-3 mt-6">
              <button
                onClick={() => setShowAddPublicBody(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Abbrechen
              </button>
              <button
                onClick={handleAddPublicBody}
                className="flex-1 px-4 py-2 bg-[#004A8F] hover:bg-[#003870] text-white rounded-lg transition-all font-medium"
              >
                Hinzufügen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Company Login Modal */}
      {showCompanyLogin && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[60]">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Unternehmenskonto verbinden</h2>
              <button
                onClick={() => setShowCompanyLogin(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-6">
              Verbinden Sie Ihr Unternehmenskonto für eine automatische Verifizierung und schnellere Bearbeitung.
            </p>

            <div className="border-2 border-gray-200 rounded-xl p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Login mit Unternehmenskonto</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Zertifikatsdatei
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Keine Datei ausgewählt"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                      readOnly
                    />
                    <button className="px-4 py-2 bg-[#004A8F] text-white rounded-lg hover:bg-[#003870] transition-colors font-medium">
                      Durchsuchen
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Passwort
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                    placeholder="Passwort eingeben"
                  />
                </div>

                <button className="w-full py-2.5 bg-[#004A8F] text-white rounded-lg hover:bg-[#003870] transition-colors font-medium">
                  Mit Zertifikat anmelden
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  Noch kein Unternehmenskonto?{' '}
                  <a href="#" className="text-[#004A8F] hover:underline">
                    Hier registrieren
                  </a>
                </p>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={() => {
                  setPendingEntityType('company')
                  setShowSkipLoginWarning(true)
                }}
                className="text-sm text-gray-600 hover:text-gray-900 underline"
              >
                Ohne Unternehmenskonto fortfahren
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Public Body Login Modal */}
      {showPublicBodyLogin && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[60]">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Organisationskonto verbinden</h2>
              <button
                onClick={() => setShowPublicBodyLogin(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-6">
              Verbinden Sie Ihr Organisationskonto für eine automatische Verifizierung und schnellere Bearbeitung.
            </p>

            <div className="border-2 border-gray-200 rounded-xl p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Login mit Organisationskonto</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Zertifikatsdatei
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Keine Datei ausgewählt"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                      readOnly
                    />
                    <button className="px-4 py-2 bg-[#004A8F] text-white rounded-lg hover:bg-[#003870] transition-colors font-medium">
                      Durchsuchen
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Passwort
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                    placeholder="Passwort eingeben"
                  />
                </div>

                <button className="w-full py-2.5 bg-[#004A8F] text-white rounded-lg hover:bg-[#003870] transition-colors font-medium">
                  Mit Zertifikat anmelden
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  Noch kein Organisationskonto?{' '}
                  <a href="#" className="text-[#004A8F] hover:underline">
                    Hier registrieren
                  </a>
                </p>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={() => {
                  setPendingEntityType('public_body')
                  setShowSkipLoginWarning(true)
                }}
                className="text-sm text-gray-600 hover:text-gray-900 underline"
              >
                Ohne Organisationskonto fortfahren
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Skip Login Warning Modal */}
      {showSkipLoginWarning && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[70]">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Hinweis zur Verifizierung</h2>
              <button
                onClick={() => {
                  setShowSkipLoginWarning(false)
                  setPendingEntityType(null)
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                Ohne das {pendingEntityType === 'company' ? 'Unternehmenskonto' : 'Organisationskonto'} wird {pendingEntityType === 'company' ? 'das Unternehmen' : 'die Einrichtung'} unverifiziert angelegt.
                Dies führt zu manuellen Prüfungen und somit zu längeren Bearbeitungszeiträumen.
                Auch die neuen KI-Funktionalitäten stehen somit nur eingeschränkt zur Verfügung.
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => {
                  setShowSkipLoginWarning(false)
                  setPendingEntityType(null)
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Zurück zum Login
              </button>
              <button
                onClick={() => {
                  setShowSkipLoginWarning(false)
                  if (pendingEntityType === 'company') {
                    setShowCompanyLogin(false)
                    setShowAddCompany(true)
                  } else {
                    setShowPublicBodyLogin(false)
                    setShowAddPublicBody(true)
                  }
                  setPendingEntityType(null)
                }}
                className="flex-1 px-4 py-2 bg-[#004A8F] hover:bg-[#003870] text-white rounded-lg transition-all font-medium"
              >
                Trotzdem fortfahren
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
