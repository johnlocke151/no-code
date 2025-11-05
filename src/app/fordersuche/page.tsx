'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, Filter, ArrowRight, Euro, Clock, Users, Building } from 'lucide-react'
import { FundingProgram, FundingFilters } from '@/types/funding'
import { MOCK_FUNDING_PROGRAMS, filterFundingPrograms, checkSachsenAnhaltWeiterbildung } from '@/lib/mockData'

export default function FordersuchwePage() {
  const [filters, setFilters] = useState<FundingFilters>({
    targetAudience: '',
    industry: '',
    purpose: '',
    type: ''
  })
  
  const [results, setResults] = useState<FundingProgram[]>(MOCK_FUNDING_PROGRAMS)
  const [showFilters, setShowFilters] = useState(false)
  const [highlightSachsenAnhalt, setHighlightSachsenAnhalt] = useState(false)

  // Update results when filters change
  useEffect(() => {
    const filteredResults = filterFundingPrograms(MOCK_FUNDING_PROGRAMS, filters)
    setResults(filteredResults)
    
    // Check if Demo WEITERBILDUNG should be highlighted
    setHighlightSachsenAnhalt(checkSachsenAnhaltWeiterbildung(filters))
  }, [filters])

  const handleFilterChange = (field: keyof FundingFilters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const clearFilters = () => {
    setFilters({
      targetAudience: '',
      industry: '',
      purpose: '',
      type: ''
    })
  }

  const hasActiveFilters = Object.values(filters).some(value => value !== '')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Modern Header */}
      <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200/60 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-6">
          {/* Top Navigation */}
          <div className="flex items-center justify-between py-4 border-b border-slate-100">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-4">
                <div className="h-10 w-10 bg-gradient-to-r from-primary to-accent rounded-xl flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-sm">IB</span>
                </div>
                <div>
                  <span className="text-slate-900 font-bold text-lg">Investitionsbank</span>
                  <div className="text-slate-600 text-sm font-medium">Demo</div>
                </div>
              </div>
              <nav className="hidden lg:flex items-center space-x-8">
                <span className="text-slate-600 hover:text-primary transition-colors cursor-pointer font-medium">Unternehmen</span>
                <span className="text-primary font-bold relative">
                  Privatpersonen
                  <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-primary to-accent"></div>
                </span>
                <span className="text-slate-600 hover:text-primary transition-colors cursor-pointer font-medium">Öffentliche Einrichtungen</span>
                <span className="text-slate-600 hover:text-primary transition-colors cursor-pointer font-medium">Gründer</span>
                <span className="text-slate-600 hover:text-primary transition-colors cursor-pointer font-medium">Gesundheit & Pflege</span>
              </nav>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 bg-slate-100 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-slate-700 text-sm font-medium">0800 56 007 57</span>
              </div>
              <Link href="/portal" className="bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-lg hover:shadow-md transition-all duration-200 text-sm font-semibold">
                ANMELDEN
              </Link>
            </div>
          </div>

          {/* Main Header */}
          <div className="py-8">
            <div className="flex items-center justify-between mb-6">
              <nav className="flex items-center space-x-3 text-sm">
                <Link href="/" className="text-slate-600 hover:text-primary transition-colors font-medium">
                  Startseite
                </Link>
                <div className="w-1 h-1 bg-slate-400 rounded-full"></div>
                <span className="text-slate-900 font-semibold">Förderfinder</span>
              </nav>
            </div>

            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Search className="w-4 h-4 mr-2" />
                Förderungen finden & beantragen
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                <span className="text-primary">FÖRDER</span><span className="text-slate-900">FINDER</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
                Entdecken Sie passende Förderungen und Finanzierungen der Demo Investitionsbank.
                <br />
                <span className="font-semibold text-slate-900">Jederzeit verfügbar • Digital & sicher • Transparent</span>
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="flex gap-8 max-w-7xl mx-auto">
          {/* Modern Sidebar Filter */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-white/80 backdrop-blur-lg border border-slate-200/60 rounded-2xl shadow-lg p-6 sticky top-24">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
                <Filter className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Filter</h2>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">Sie sind eine</label>
                <select
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200"
                  value={filters.targetAudience}
                  onChange={(e) => handleFilterChange('targetAudience', e.target.value)}
                >
                  <option value="" className="text-slate-400">Auswahl treffen</option>
                  <option value="PRIVATPERSON">Privatperson</option>
                  <option value="FREIBERUFLER">Freiberufler</option>
                  <option value="EXISTENZGRÜNDER">Existenzgründer</option>
                  <option value="UNTERNEHMEN">Unternehmen</option>
                  <option value="BANK">Bank/Sparkasse</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">Branche</label>
                <select
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200"
                  value={filters.industry}
                  onChange={(e) => handleFilterChange('industry', e.target.value)}
                >
                  <option value="" className="text-slate-400">Auswahl treffen</option>
                  <option value="PRIVATPERSON">Privatperson</option>
                  <option value="DIENSTLEISTUNGEN">Dienstleistungen</option>
                  <option value="FORSCHUNG_ENTWICKLUNG">Forschung und Entwicklung</option>
                  <option value="HERSTELLUNG">Herstellung von Gütern</option>
                  <option value="HANDEL">Handel</option>
                  <option value="TECHNOLOGIE">Technologie</option>
                  <option value="GESUNDHEIT">Gesundheit</option>
                  <option value="BILDUNG">Bildung</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">Wofür benötigen Sie die Förderung?</label>
                <select
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200"
                  value={filters.purpose}
                  onChange={(e) => handleFilterChange('purpose', e.target.value)}
                >
                  <option value="" className="text-slate-400">Auswahl treffen</option>
                  <option value="AUSBILDUNG_WEITERBILDUNG">Ausbildung/Weiterbildung</option>
                  <option value="EXISTENZGRÜNDUNG">Existenzgründung</option>
                  <option value="DIGITALISIERUNG">Digitalisierung</option>
                  <option value="FORSCHUNG_INNOVATION">Forschung und Innovation</option>
                  <option value="EXPANSION">Expansion</option>
                  <option value="MODERNISIERUNG">Modernisierung</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">Was benötigen Sie?</label>
                <select
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200"
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                >
                  <option value="" className="text-slate-400">Auswahl treffen</option>
                  <option value="ZUSCHUSS">Zuschuss</option>
                  <option value="DARLEHEN">Darlehen</option>
                  <option value="BÜRGSCHAFT">Bürgschaft/Garantie</option>
                </select>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <button
                className="w-full bg-gradient-to-r from-primary to-accent text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200"
                onClick={() => {}}
              >
                {results.length} Ergebnisse anzeigen
              </button>

              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="w-full text-sm text-slate-600 hover:text-slate-900 underline underline-offset-2 hover:no-underline transition-all"
                >
                  Filter zurücksetzen
                </button>
              )}
            </div>
          </div>
        </div>

          {/* Main Content */}
          <div className="flex-1">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 bg-slate-100 px-3 py-1.5 rounded-full">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-slate-700 text-sm font-medium">{results.length} Programme gefunden</span>
                </div>
                {hasActiveFilters && (
                  <div className="flex items-center space-x-2 bg-primary/10 px-3 py-1.5 rounded-full">
                    <Filter className="w-3 h-3 text-primary" />
                    <span className="text-primary text-sm font-medium">Filter aktiv</span>
                  </div>
                )}
              </div>
              <Link href="/" className="text-slate-600 hover:text-primary transition-colors text-sm font-medium">
                🔊 Vorlesen
              </Link>
            </div>

            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-3">
                Ihre <span className="text-primary">Förderungen</span>
              </h2>
              <p className="text-lg text-slate-600">
                Entdecken Sie die passenden Programme für Ihre Bedürfnisse
              </p>
            </div>
          </div>

          {/* Special Highlight for Demo WEITERBILDUNG */}
          {highlightSachsenAnhalt && (
            <div className="bg-gradient-to-r from-emerald-50 via-cyan-50 to-blue-50 border-2 border-emerald-200 rounded-2xl p-8 mb-8 shadow-lg">
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <Search className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span className="text-emerald-700 text-sm font-semibold uppercase tracking-wide">Perfekte Übereinstimmung</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">
                    Demo WEITERBILDUNG empfohlen!
                  </h3>
                  <p className="text-slate-700 mb-6 leading-relaxed">
                    Basierend auf Ihrer Auswahl haben wir das perfekte Programm für Sie identifiziert.
                    <strong className="text-slate-900"> "Demo WEITERBILDUNG"</strong> passt optimal zu Ihren Angaben
                    und bietet Ihnen die bestmögliche Förderung.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      href="/programme/demo-weiterbildung"
                      className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200"
                    >
                      <span>Programm ansehen</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/antrag/start?programId=demo-weiterbildung`}
                      className="inline-flex items-center justify-center space-x-2 bg-white text-emerald-600 border-2 border-emerald-200 px-6 py-3 rounded-xl font-semibold hover:bg-emerald-50 transition-all duration-200"
                    >
                      <span>Sofort beantragen</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          <div className="space-y-6">
            {results.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <div className="w-16 h-16 bg-gradient-to-r from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Search className="h-8 w-8 text-slate-400" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  Keine Programme gefunden
                </h3>
                <p className="text-slate-600 mb-8 max-w-md mx-auto">
                  Versuchen Sie andere Filterkriterien oder setzen Sie die Filter zurück,
                  um alle verfügbaren Programme zu sehen.
                </p>
                <button
                  onClick={clearFilters}
                  className="bg-gradient-to-r from-primary to-accent text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200"
                >
                  Filter zurücksetzen
                </button>
              </div>
            ) : (
              results.map((program) => (
                <div
                  key={program.id}
                  className={`bg-white rounded-2xl border shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden ${
                    program.id === 'demo-weiterbildung' && highlightSachsenAnhalt
                      ? 'ring-2 ring-emerald-200 border-emerald-300 shadow-emerald-100'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <h3 className="text-2xl font-bold text-slate-900">
                            {program.name}
                          </h3>
                          {program.id === 'demo-weiterbildung' && highlightSachsenAnhalt && (
                            <div className="flex items-center space-x-1 bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs font-semibold">
                              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                              <span>Empfohlen</span>
                            </div>
                          )}
                        </div>
                        <p className="text-slate-600 mb-4 leading-relaxed">
                          {program.shortDescription}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center space-x-2 text-slate-600">
                            <Building className="h-4 w-4 text-slate-400" />
                            <span className="font-medium">{program.provider}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-slate-600">
                            <Euro className="h-4 w-4 text-slate-400" />
                            <span className="font-bold text-slate-900">
                              {program.amount.min.toLocaleString()} - {program.amount.max.toLocaleString()} €
                            </span>
                          </div>
                          <div className="flex items-center space-x-2 text-slate-600">
                            <Clock className="h-4 w-4 text-slate-400" />
                            <span>{program.processingTime}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-3 ml-6">
                        <span className={`px-4 py-2 rounded-xl text-sm font-semibold shadow-sm ${
                          program.type === 'ZUSCHUSS' ? 'bg-emerald-100 text-emerald-800' :
                          program.type === 'DARLEHEN' ? 'bg-blue-100 text-blue-800' :
                          'bg-purple-100 text-purple-800'
                        }`}>
                          {program.type}
                        </span>
                        <span className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 text-slate-700">
                          {program.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-slate-100">
                      <div className="flex items-center space-x-2 text-sm text-slate-600">
                        <Users className="h-4 w-4 text-slate-400" />
                        <span className="font-medium">{program.targetAudience.join(', ')}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Link
                          href={program.detailsUrl}
                          className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-slate-600 bg-slate-100 border border-slate-300 rounded-xl hover:bg-slate-200 hover:text-slate-900 transition-all duration-200"
                        >
                          Details ansehen
                        </Link>
                        <Link
                          href={`/antrag/start?programId=${program.id}`}
                          className="inline-flex items-center justify-center space-x-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-primary to-accent rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200"
                        >
                          <span>Jetzt beantragen</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* CTA Section */}
          {results.length > 0 && (
            <div className="bg-gradient-to-r from-blue-50 via-cyan-50 to-blue-50 border border-blue-200 rounded-2xl p-8 mt-12 text-center shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Benötigen Sie Unterstützung?
              </h3>
              <p className="text-lg text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                Unsere erfahrenen Förderberater helfen Ihnen gerne bei der Auswahl des passenden Programms
                und unterstützen Sie kostenlos bei der Antragstellung.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
                <Link
                  href="/portal"
                  className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-primary to-accent text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200"
                >
                  <span>Kostenlose Beratung anfragen</span>
                </Link>
                <a
                  href="tel:0391-56789-123"
                  className="inline-flex items-center justify-center space-x-2 bg-white text-primary border-2 border-primary/20 px-8 py-4 rounded-xl font-semibold hover:bg-primary/5 hover:border-primary/40 transition-all duration-200"
                >
                  <span>📞 0800 123 4567</span>
                </a>
              </div>
            </div>
          )}
          </div>
        </div>
      </main>
    </div>
  )
}