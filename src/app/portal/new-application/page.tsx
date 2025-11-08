'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Home,
  FileText,
  Folder,
  CheckSquare,
  Mail,
  User,
  LogOut,
  Menu,
  Search,
  ChevronDown,
  ArrowRight
} from 'lucide-react'

interface Program {
  id: string
  name: string
  description: string
  targetGroup: string
  purpose: string
  type: string
}

const mockPrograms: Program[] = [
  {
    id: 'prog-1',
    name: 'KMU-Innovationsförderung 2026',
    description: 'Förderung von Forschungs- und Entwicklungsprojekten für kleine und mittlere Unternehmen',
    targetGroup: 'Kleine und mittlere Unternehmen',
    purpose: 'Forschung und Entwicklung',
    type: 'Zuschuss'
  },
  {
    id: 'prog-2',
    name: 'Digitalisierungsbonus',
    description: 'Unterstützung bei der digitalen Transformation von KMU',
    targetGroup: 'Kleine und mittlere Unternehmen',
    purpose: 'Digitalisierung',
    type: 'Zuschuss'
  },
  {
    id: 'prog-3',
    name: 'Startup-Gründungsförderung',
    description: 'Finanzielle Unterstützung für innovative Gründungsvorhaben',
    targetGroup: 'Startups und Gründer',
    purpose: 'Gründung',
    type: 'Zuschuss'
  },
  {
    id: 'prog-4',
    name: 'Energieeffizienz-Programm',
    description: 'Förderung energieeffizienter Maßnahmen in Unternehmen',
    targetGroup: 'Kleine und mittlere Unternehmen',
    purpose: 'Energieeffizienz',
    type: 'Zuschuss'
  },
  {
    id: 'prog-5',
    name: 'Wachstumskredit Plus',
    description: 'Günstige Kredite für Wachstums- und Investitionsprojekte',
    targetGroup: 'Mittlere Unternehmen',
    purpose: 'Investition',
    type: 'Kredit'
  }
]

const targetGroups = [
  'Kleine und mittlere Unternehmen',
  'Startups und Gründer',
  'Mittlere Unternehmen',
  'Großunternehmen'
]

const purposes = [
  'Forschung und Entwicklung',
  'Digitalisierung',
  'Gründung',
  'Energieeffizienz',
  'Investition',
  'Export'
]

const types = [
  'Zuschuss',
  'Kredit',
  'Bürgschaft',
  'Beteiligung'
]

export default function NewApplicationPage() {
  const router = useRouter()
  const [sidebarExpanded, setSidebarExpanded] = useState(false)
  const [selectedTargetGroup, setSelectedTargetGroup] = useState('')
  const [selectedPurpose, setSelectedPurpose] = useState('')
  const [selectedType, setSelectedType] = useState('')

  const filteredPrograms = mockPrograms.filter(program => {
    if (selectedTargetGroup && program.targetGroup !== selectedTargetGroup) return false
    if (selectedPurpose && program.purpose !== selectedPurpose) return false
    if (selectedType && program.type !== selectedType) return false
    return true
  })

  const handleStartApplication = (programId: string) => {
    // Navigate to application start page with program ID
    router.push(`/antrag/start?programId=${programId}`)
  }

  return (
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
            <span className="text-sm text-white/90 font-medium">Neuen Förderantrag stellen</span>
          </div>

          <div className="relative w-96">
            <input
              type="text"
              placeholder="Suchbegriff eingeben..."
              className="w-full px-4 py-2 pr-10 text-sm rounded-lg border border-gray-200 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </header>

        <div className="flex-1 px-12 py-8 overflow-y-auto">
          <h1 className="text-3xl font-bold text-white mb-8 drop-shadow-sm">Förderprogramm auswählen</h1>

          {/* Filter Section */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Förderzielgruppe */}
              <div>
                <label className="block text-sm font-semibold text-white mb-3">Förderzielgruppe</label>
                <select
                  value={selectedTargetGroup}
                  onChange={(e) => setSelectedTargetGroup(e.target.value)}
                  className="w-full px-4 py-3 text-base rounded-lg border border-white/30 bg-white/95 text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50 appearance-none cursor-pointer"
                >
                  <option value="">Auswahl treffen</option>
                  {targetGroups.map(group => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>
              </div>

              {/* Förderzweck */}
              <div>
                <label className="block text-sm font-semibold text-white mb-3">Förderzweck</label>
                <select
                  value={selectedPurpose}
                  onChange={(e) => setSelectedPurpose(e.target.value)}
                  className="w-full px-4 py-3 text-base rounded-lg border border-white/30 bg-white/95 text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50 appearance-none cursor-pointer"
                >
                  <option value="">Auswahl treffen</option>
                  {purposes.map(purpose => (
                    <option key={purpose} value={purpose}>{purpose}</option>
                  ))}
                </select>
              </div>

              {/* Förderart */}
              <div>
                <label className="block text-sm font-semibold text-white mb-3">Förderart</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-4 py-3 text-base rounded-lg border border-white/30 bg-white/95 text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50 appearance-none cursor-pointer"
                >
                  <option value="">Auswahl treffen</option>
                  {types.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Programs List */}
          <div className="space-y-4">
            {filteredPrograms.length === 0 ? (
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20">
                <p className="text-gray-500">Keine Förderprogramme gefunden. Bitte passen Sie Ihre Filter an.</p>
              </div>
            ) : (
              filteredPrograms.map(program => (
                <div key={program.id} className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:shadow-xl transition-all">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{program.name}</h3>
                      <p className="text-sm text-gray-600 mb-4">{program.description}</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                          {program.targetGroup}
                        </span>
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                          {program.purpose}
                        </span>
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">
                          {program.type}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleStartApplication(program.id)}
                      className="px-6 py-3 bg-[#004A8F] hover:bg-[#003870] text-white rounded-lg transition-all font-semibold flex items-center gap-2 whitespace-nowrap shadow-md hover:shadow-lg"
                    >
                      Antrag starten
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
