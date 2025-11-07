'use client'

import Link from 'next/link'
import {
  Home,
  FileText,
  Bell,
  User,
  Folder,
  Menu,
  Search,
  ChevronRight
} from 'lucide-react'

export default function PortalDashboard() {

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
      {/* Narrow Icon Sidebar */}
      <aside className="w-20 bg-[#004A8F]/95 backdrop-blur-md shadow-2xl flex flex-col items-center py-6 space-y-6 relative z-10 border-r border-white/10">
        <div className="w-11 h-11 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105 hover:bg-white/25">
          <span className="text-white font-bold text-base">IB</span>
        </div>

        <button className="text-white/70 hover:text-white transition-all hover:scale-110 active:scale-95 group">
          <Menu className="h-6 w-6" />
          <span className="text-xs mt-1 block font-medium">Menü</span>
        </button>

        <button className="text-white/70 hover:text-white transition-all hover:scale-110 active:scale-95 group">
          <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:bg-white/30 transition-all">
            <span className="text-xs font-bold text-white">AB</span>
          </div>
          <span className="text-xs mt-1 block font-medium">Rolle</span>
        </button>

        <div className="h-px w-12 bg-white/20 my-2"></div>

        <button className="text-white transition-all hover:scale-110 active:scale-95 p-2 rounded-lg bg-white/20 shadow-sm hover:bg-white/30">
          <Home className="h-6 w-6" />
        </button>

        <button className="text-white/60 hover:text-white transition-all hover:scale-110 active:scale-95 p-2 rounded-lg hover:bg-white/10">
          <Folder className="h-6 w-6" />
        </button>

        <button className="text-white/60 hover:text-white transition-all hover:scale-110 active:scale-95 p-2 rounded-lg hover:bg-white/10">
          <FileText className="h-6 w-6" />
        </button>

        <button className="text-white/60 hover:text-white transition-all hover:scale-110 active:scale-95 p-2 rounded-lg hover:bg-white/10 relative">
          <Bell className="h-6 w-6" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-[#004A8F]"></span>
        </button>

        <div className="flex-1"></div>

        <button className="text-white/60 hover:text-white transition-all hover:scale-110 active:scale-95 p-2 rounded-lg hover:bg-white/10">
          <User className="h-6 w-6" />
        </button>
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
              className="w-full px-4 py-2 pr-10 text-sm rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/50 focus:outline-none focus:bg-white/15 focus:border-white/30 transition-all backdrop-blur-sm"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/50" />
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 px-12 py-5 overflow-hidden flex flex-col">
          <h1 className="text-3xl font-bold text-white mb-4 drop-shadow-sm">Übersicht</h1>

          {/* Meine Anträge Section */}
          <div className="mb-4 flex-shrink-0">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold text-white drop-shadow-sm">Meine Anträge</h2>
              <Link href="/portal/applications" className="text-white/90 hover:text-white text-sm font-medium flex items-center transition-all group">
                Alle anzeigen
                <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Application Card */}
              <div>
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
              </div>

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
                  <select className="text-sm border border-gray-200 bg-gray-50 text-gray-900 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#004A8F]/20 focus:border-[#004A8F] transition-all cursor-pointer hover:border-gray-300">
                    <option>Alle</option>
                  </select>
                </div>

                <div className="divide-y divide-gray-200 flex-1 overflow-y-auto">
                  {tasks.map((task) => (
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
                  <select className="text-sm border border-gray-200 bg-gray-50 text-gray-900 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#004A8F]/20 focus:border-[#004A8F] transition-all cursor-pointer hover:border-gray-300">
                    <option>Ungelesen</option>
                  </select>
                </div>

                <div className="divide-y divide-gray-200 flex-1 overflow-y-auto">
                  {messages.map((message) => (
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
              <Link href="/impressum" className="hover:text-white transition-colors font-medium">
                Impressum
              </Link>
              <p className="font-medium">© 2025 Demo IB, Frankfurt am Main</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
