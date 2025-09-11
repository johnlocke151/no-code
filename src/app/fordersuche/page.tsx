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
    
    // Check if Sachsen-Anhalt WEITERBILDUNG should be highlighted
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
    <div className="min-h-screen bg-white">
      {/* IB Header */}
      <header className="ib-header">
        <div className="container mx-auto px-4">
          {/* Top Navigation */}
          <div className="flex items-center justify-between py-3 border-b border-white/20">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded bg-white/20 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">IB</span>
                </div>
                <span className="text-white font-medium">Investitionsbank Sachsen-Anhalt</span>
              </div>
              <nav className="hidden lg:flex items-center space-x-6">
                <span className="text-white/90 hover:text-white transition-colors cursor-pointer">Unternehmen</span>
                <span className="text-white font-medium">Privatpersonen</span>
                <span className="text-white/90 hover:text-white transition-colors cursor-pointer">Öffentliche Einrichtungen</span>
                <span className="text-white/90 hover:text-white transition-colors cursor-pointer">Gründer</span>
                <span className="text-white/90 hover:text-white transition-colors cursor-pointer">Gesundheit & Pflege</span>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-white/90 text-sm">📞 0800 56 007 57</span>
              <Link href="/portal" className="text-white/90 hover:text-white transition-colors text-sm">
                ANMELDEN
              </Link>
            </div>
          </div>

          {/* Main Header */}
          <div className="py-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Link href="/" className="text-white/90 hover:text-white transition-colors text-sm">
                  Startseite
                </Link>
                <span className="text-white/60">→</span>
                <span className="text-white text-sm">Förderfinder</span>
              </div>
            </div>
            
            <h1 className="text-4xl font-bold text-white mt-4 mb-2">
              FÖRDERFINDER
            </h1>
            <p className="text-white/90 text-lg">
              Beantragen Sie hier Förderungen und Finanzierungen der Investitionsbank Sachsen-Anhalt.<br />
              Ihre Vorteile: jederzeit verfügbar, digital und sicher, übersichtlich und transparent
            </p>
          </div>
        </div>
      </header>

      <main className="flex min-h-screen">
        {/* Sidebar Filter */}
        <div className="w-80 flex-shrink-0">
          <div className="ib-filter-sidebar h-full">
            <h2 className="text-xl font-bold text-white mb-6">FÖRDERFINDER</h2>
            
            <div className="ib-filter-field">
              <label className="ib-filter-label">Sie sind eine</label>
              <select
                className="ib-filter-select"
                value={filters.targetAudience}
                onChange={(e) => handleFilterChange('targetAudience', e.target.value)}
              >
                <option value="">Auswahl treffen</option>
                <option value="PRIVATPERSON">Privatperson</option>
                <option value="FREIBERUFLER">Freiberufler</option>
                <option value="EXISTENZGRÜNDER">Existenzgründer</option>
                <option value="UNTERNEHMEN">Unternehmen</option>
                <option value="BANK">Bank/Sparkasse</option>
              </select>
            </div>

            <div className="ib-filter-field">
              <label className="ib-filter-label">Branche</label>
              <select
                className="ib-filter-select"
                value={filters.industry}
                onChange={(e) => handleFilterChange('industry', e.target.value)}
              >
                <option value="">Auswahl treffen</option>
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

            <div className="ib-filter-field">
              <label className="ib-filter-label">Wofür benötigen Sie die Förderung?</label>
              <select
                className="ib-filter-select"
                value={filters.purpose}
                onChange={(e) => handleFilterChange('purpose', e.target.value)}
              >
                <option value="">Auswahl treffen</option>
                <option value="AUSBILDUNG_WEITERBILDUNG">Ausbildung/Weiterbildung</option>
                <option value="EXISTENZGRÜNDUNG">Existenzgründung</option>
                <option value="DIGITALISIERUNG">Digitalisierung</option>
                <option value="FORSCHUNG_INNOVATION">Forschung und Innovation</option>
                <option value="EXPANSION">Expansion</option>
                <option value="MODERNISIERUNG">Modernisierung</option>
              </select>
            </div>

            <div className="ib-filter-field">
              <label className="ib-filter-label">Was benötigen Sie?</label>
              <select
                className="ib-filter-select"
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
              >
                <option value="">Auswahl treffen</option>
                <option value="ZUSCHUSS">Zuschuss</option>
                <option value="DARLEHEN">Darlehen</option>
                <option value="BÜRGSCHAFT">Bürgschaft/Garantie</option>
              </select>
            </div>

            <button
              className="ib-filter-button mt-6 w-full"
              onClick={() => {}}
            >
              {results.length} ERGEBNISSE ANZEIGEN
            </button>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="w-full mt-3 text-sm text-white/80 hover:text-white underline"
              >
                Filter zurücksetzen
              </button>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8 bg-white">
          <div className="mb-8">
            <div className="text-sm text-gray-600 mb-2">
              <Link href="/" className="hover:text-blue-600">Vorlesen</Link>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              FÖRDERFINDER
            </h1>
            <p className="text-lg text-gray-600">
              {results.length} Suchergebnisse
            </p>
          </div>

          {/* Special Highlight for Sachsen-Anhalt WEITERBILDUNG */}
          {highlightSachsenAnhalt && (
            <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-lg p-6 mb-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Search className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Perfekte Übereinstimmung gefunden!
                  </h3>
                  <p className="text-gray-700 mb-4">
                    Basierend auf Ihrer Auswahl empfehlen wir Ihnen besonders das Programm 
                    <strong> "Sachsen-Anhalt WEITERBILDUNG"</strong>. 
                    Diese Förderung passt optimal zu Ihren Angaben.
                  </p>
                  <Link 
                    href="/programme/sachsen-anhalt-weiterbildung"
                    className="btn-primary inline-flex items-center space-x-2"
                  >
                    <span>Programm ansehen</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          <div className="space-y-6">
            {results.length === 0 ? (
              <div className="text-center py-12">
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Keine Programme gefunden
                </h3>
                <p className="text-gray-600 mb-4">
                  Versuchen Sie andere Filterkriterien oder setzen Sie die Filter zurück.
                </p>
                <button onClick={clearFilters} className="btn-primary">
                  Filter zurücksetzen
                </button>
              </div>
            ) : (
              results.map((program) => (
                <div 
                  key={program.id} 
                  className={`bg-gray-50 rounded-lg border hover:shadow-md transition-shadow ${
                    program.id === 'sachsen-anhalt-weiterbildung' && highlightSachsenAnhalt 
                      ? 'ring-2 ring-green-200 border-green-300' 
                      : 'border-gray-200'
                  }`}
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {program.name}
                        </h3>
                        <p className="text-gray-600 mb-3">
                          {program.shortDescription}
                        </p>
                        <div className="flex items-center text-sm text-gray-500 space-x-4">
                          <span className="flex items-center space-x-1">
                            <Building className="h-4 w-4" />
                            <span>{program.provider}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Euro className="h-4 w-4" />
                            <span>{program.amount.min.toLocaleString()} - {program.amount.max.toLocaleString()} €</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{program.processingTime}</span>
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-2 ml-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          program.type === 'ZUSCHUSS' ? 'bg-green-100 text-green-800' :
                          program.type === 'DARLEHEN' ? 'bg-blue-100 text-blue-800' :
                          'bg-purple-100 text-purple-800'
                        }`}>
                          {program.type}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {program.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{program.targetAudience.join(', ')}</span>
                        </span>
                      </div>
                      <div className="flex space-x-3">
                        <Link 
                          href={program.detailsUrl}
                          className="btn-secondary"
                        >
                          Details ansehen
                        </Link>
                        <Link 
                          href={`/antrag/start?programId=${program.id}`}
                          className="btn-primary"
                        >
                          Jetzt beantragen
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
            <div className="bg-blue-50 rounded-lg p-8 mt-12 text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Benötigen Sie Unterstützung?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Unsere Förderberater helfen Ihnen gerne bei der Auswahl des passenden Programms 
                und unterstützen Sie bei der Antragstellung.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/portal" className="btn-primary">
                  Kostenlose Beratung anfragen
                </Link>
                <a href="tel:0391-56789-123" className="btn-secondary">
                  0391 56789-123
                </a>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}