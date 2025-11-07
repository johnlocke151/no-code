'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Search, Filter, ArrowRight, Euro, Clock, Users, Building } from 'lucide-react'
import { FundingProgram, FundingFilters } from '@/types/funding'
import { MOCK_FUNDING_PROGRAMS, filterFundingPrograms, checkSachsenAnhaltWeiterbildung } from '@/lib/mockData'
import { PreCheckWizard } from '@/components/ui/PreCheckWizard'

export default function FordersuchwePage() {
  const searchParams = useSearchParams()

  const [filters, setFilters] = useState<FundingFilters>({
    targetAudience: '',
    industry: '',
    purpose: '',
    type: ''
  })

  const [results, setResults] = useState<FundingProgram[]>(MOCK_FUNDING_PROGRAMS)
  const [showFilters, setShowFilters] = useState(false)
  const [highlightSachsenAnhalt, setHighlightSachsenAnhalt] = useState(false)

  // Initialize filters from URL parameters
  useEffect(() => {
    const audienceParam = searchParams.get('audience')
    const purposeParam = searchParams.get('purpose')
    const typeParam = searchParams.get('type')

    // Map URL params to filter values
    const audienceMap: Record<string, string> = {
      'privatperson': 'PRIVATPERSON',
      'unternehmen': 'UNTERNEHMEN',
      'kommunen': 'EXISTENZGRÜNDER'
    }

    const purposeMap: Record<string, string> = {
      'weiterbildung': 'AUSBILDUNG_WEITERBILDUNG',
      'existenzgruendung': 'EXISTENZGRÜNDUNG',
      'innovation': 'FORSCHUNG_INNOVATION'
    }

    const typeMap: Record<string, string> = {
      'zuschuss': 'ZUSCHUSS',
      'darlehen': 'DARLEHEN',
      'buergschaft': 'BÜRGSCHAFT'
    }

    if (audienceParam || purposeParam || typeParam) {
      setFilters({
        targetAudience: audienceParam ? (audienceMap[audienceParam] || '') : '',
        industry: '',
        purpose: purposeParam ? (purposeMap[purposeParam] || '') : '',
        type: typeParam ? (typeMap[typeParam] || '') : ''
      })
    }
  }, [searchParams])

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
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-[#004A8F] rounded flex items-center justify-center">
                <span className="text-white font-bold text-xl">IB</span>
              </div>
              <div>
                <div className="text-sm text-gray-500">Bank aus Verantwortung</div>
              </div>
            </div>
            <nav className="flex items-center space-x-8">
              <Link href="#" className="text-gray-700 hover:text-[#004A8F] text-sm font-medium bg-gray-100 px-4 py-2 rounded">
                Privatpersonen
              </Link>
              <Link href="#" className="text-gray-700 hover:text-[#004A8F] text-sm font-medium">
                Unternehmen
              </Link>
              <Link href="#" className="text-gray-700 hover:text-[#004A8F] text-sm font-medium">
                Öffentliche Einrichtungen
              </Link>
              <Link href="/portal" className="text-[#004A8F] hover:underline text-sm font-medium">
                Zum Kundenportal
              </Link>
              <span className="text-gray-600 text-sm">English</span>
            </nav>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="container mx-auto px-6 py-3">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-[#004A8F] hover:underline">
              Startseite
            </Link>
            <span className="text-gray-400">•</span>
            <span className="text-gray-700">Förderfinder</span>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-6 py-8">
        <div className="flex gap-8 max-w-7xl mx-auto">
          {/* Sidebar Filter */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-white border border-gray-200 rounded-lg shadow p-6 sticky top-24">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-[#004A8F] rounded flex items-center justify-center">
                <Filter className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Filter</h2>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Sie sind eine</label>
                <select
                  className="w-full px-3 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#004A8F]/20 focus:border-[#004A8F] transition-all"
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

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Branche</label>
                <select
                  className="w-full px-3 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#004A8F]/20 focus:border-[#004A8F] transition-all"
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

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Wofür benötigen Sie die Förderung?</label>
                <select
                  className="w-full px-3 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#004A8F]/20 focus:border-[#004A8F] transition-all"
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

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Was benötigen Sie?</label>
                <select
                  className="w-full px-3 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#004A8F]/20 focus:border-[#004A8F] transition-all"
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                >
                  <option value="">Auswahl treffen</option>
                  <option value="ZUSCHUSS">Zuschuss</option>
                  <option value="DARLEHEN">Darlehen</option>
                  <option value="BÜRGSCHAFT">Bürgschaft/Garantie</option>
                </select>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                className="w-full bg-[#004A8F] text-white px-6 py-3 rounded font-semibold hover:bg-[#003A7F] transition-all duration-200"
                onClick={() => {}}
              >
                {results.length} Ergebnisse anzeigen
              </button>

              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="w-full text-sm text-gray-600 hover:text-gray-900 underline transition-all"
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
                <div className="flex items-center space-x-2 bg-gray-100 px-3 py-1.5 rounded">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700 text-sm font-medium">{results.length} Programme gefunden</span>
                </div>
                {hasActiveFilters && (
                  <div className="flex items-center space-x-2 bg-blue-50 px-3 py-1.5 rounded">
                    <Filter className="w-3 h-3 text-[#004A8F]" />
                    <span className="text-[#004A8F] text-sm font-medium">Filter aktiv</span>
                  </div>
                )}
              </div>
              <button className="text-gray-600 hover:text-[#004A8F] transition-colors text-sm font-medium">
                🔊 Vorlesen
              </button>
            </div>

            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Ihre <span className="text-[#004A8F]">Fördermöglichkeiten</span>
              </h2>
              <p className="text-lg text-gray-600">
                Entdecken Sie die passenden Programme für Ihre Bedürfnisse
              </p>
            </div>
          </div>

          {/* Special Highlight for Demo WEITERBILDUNG */}
          {highlightSachsenAnhalt && (
            <div className="bg-green-50 border-2 border-[#007A3D] rounded-lg p-8 mb-8 shadow">
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#007A3D] rounded flex items-center justify-center">
                    <Search className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-2 h-2 bg-[#007A3D] rounded-full"></div>
                    <span className="text-[#007A3D] text-sm font-semibold uppercase">Perfekte Übereinstimmung</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Demo WEITERBILDUNG empfohlen!
                  </h3>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    Basierend auf Ihrer Auswahl haben wir das perfekte Programm für Sie identifiziert.
                    <strong className="text-gray-900"> "Demo WEITERBILDUNG"</strong> passt optimal zu Ihren Angaben
                    und bietet Ihnen die bestmögliche Förderung.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <PreCheckWizard programId="demo-weiterbildung" />
                    <Link
                      href="/programme/demo-weiterbildung"
                      className="inline-flex items-center justify-center space-x-2 bg-white text-[#007A3D] border-2 border-[#007A3D] px-6 py-3 rounded font-semibold hover:bg-green-50 transition-all duration-200"
                    >
                      <span>Programm ansehen</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/portal/login?programId=demo-weiterbildung`}
                      className="inline-flex items-center justify-center space-x-2 bg-white text-[#007A3D] border-2 border-[#007A3D] px-6 py-3 rounded font-semibold hover:bg-green-50 transition-all duration-200"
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
              <div className="text-center py-16 bg-white rounded-lg border border-gray-200 shadow">
                <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center mx-auto mb-6">
                  <Search className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Keine Programme gefunden
                </h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Versuchen Sie andere Filterkriterien oder setzen Sie die Filter zurück,
                  um alle verfügbaren Programme zu sehen.
                </p>
                <button
                  onClick={clearFilters}
                  className="bg-[#004A8F] text-white px-8 py-3 rounded font-semibold hover:bg-[#003A7F] transition-all duration-200"
                >
                  Filter zurücksetzen
                </button>
              </div>
            ) : (
              results.map((program) => (
                <div
                  key={program.id}
                  className={`bg-white rounded-lg border shadow hover:shadow-md transition-all duration-200 ${
                    program.id === 'demo-weiterbildung' && highlightSachsenAnhalt
                      ? 'ring-2 ring-[#007A3D] border-[#007A3D]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <h3 className="text-2xl font-bold text-gray-900">
                            {program.name}
                          </h3>
                          {program.id === 'demo-weiterbildung' && highlightSachsenAnhalt && (
                            <div className="flex items-center space-x-1 bg-green-100 text-[#007A3D] px-2 py-1 rounded text-xs font-semibold">
                              <div className="w-1.5 h-1.5 bg-[#007A3D] rounded-full"></div>
                              <span>Empfohlen</span>
                            </div>
                          )}
                        </div>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                          {program.shortDescription}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center space-x-2 text-gray-600">
                            <Building className="h-4 w-4 text-gray-400" />
                            <span className="font-medium">{program.provider}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-gray-600">
                            <Euro className="h-4 w-4 text-gray-400" />
                            <span className="font-bold text-gray-900">
                              {program.amount.min.toLocaleString("de-DE")} - {program.amount.max.toLocaleString("de-DE")} €
                            </span>
                          </div>
                          <div className="flex items-center space-x-2 text-gray-600">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span>{program.processingTime}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-2 ml-6">
                        <span className={`px-3 py-1.5 rounded text-xs font-semibold ${
                          program.type === 'ZUSCHUSS' ? 'bg-green-100 text-[#007A3D]' :
                          program.type === 'DARLEHEN' ? 'bg-blue-100 text-[#004A8F]' :
                          'bg-purple-100 text-purple-800'
                        }`}>
                          {program.type}
                        </span>
                        <span className="px-3 py-1.5 rounded text-xs font-semibold bg-gray-100 text-gray-700">
                          {program.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="font-medium">{program.targetAudience.join(', ')}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Link
                          href={program.detailsUrl}
                          className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-gray-600 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-all duration-200"
                        >
                          Details ansehen
                        </Link>
                        <Link
                          href={`/portal/login?programId=${program.id}`}
                          className="inline-flex items-center justify-center space-x-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#004A8F] rounded hover:bg-[#003A7F] transition-all duration-200"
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
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 mt-12 text-center shadow">
              <div className="w-16 h-16 bg-[#004A8F] rounded flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Benötigen Sie Unterstützung?
              </h3>
              <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                Unsere erfahrenen Förderberater helfen Ihnen gerne bei der Auswahl des passenden Programms
                und unterstützen Sie kostenlos bei der Antragstellung.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
                <Link
                  href="/portal"
                  className="inline-flex items-center justify-center space-x-2 bg-[#004A8F] text-white px-8 py-4 rounded font-semibold hover:bg-[#003A7F] transition-all duration-200"
                >
                  <span>Kostenlose Beratung anfragen</span>
                </Link>
                <a
                  href="tel:08001234567"
                  className="inline-flex items-center justify-center space-x-2 bg-white text-[#004A8F] border-2 border-[#004A8F]/20 px-8 py-4 rounded font-semibold hover:bg-blue-50 transition-all duration-200"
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