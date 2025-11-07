'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, ChevronDown } from 'lucide-react'

export default function HomePage() {
  const [selectedAudience, setSelectedAudience] = useState('')
  const [selectedPurpose, setSelectedPurpose] = useState('')
  const [selectedType, setSelectedType] = useState('')

  // Calculate result count based on selected filters
  const getResultCount = () => {
    let baseCount = 108 // All programs

    // Filter by audience
    if (selectedAudience === 'privatperson') baseCount = 42
    else if (selectedAudience === 'unternehmen') baseCount = 58
    else if (selectedAudience === 'kommunen') baseCount = 27

    // Further filter by purpose (if audience is selected)
    if (selectedAudience && selectedPurpose) {
      if (selectedPurpose === 'weiterbildung') baseCount = Math.floor(baseCount * 0.3)
      else if (selectedPurpose === 'existenzgruendung') baseCount = Math.floor(baseCount * 0.4)
      else if (selectedPurpose === 'innovation') baseCount = Math.floor(baseCount * 0.25)
    } else if (!selectedAudience && selectedPurpose) {
      if (selectedPurpose === 'weiterbildung') baseCount = 35
      else if (selectedPurpose === 'existenzgruendung') baseCount = 41
      else if (selectedPurpose === 'innovation') baseCount = 28
    }

    // Further filter by type (if any filter is selected)
    if ((selectedAudience || selectedPurpose) && selectedType) {
      if (selectedType === 'zuschuss') baseCount = Math.floor(baseCount * 0.6)
      else if (selectedType === 'darlehen') baseCount = Math.floor(baseCount * 0.35)
      else if (selectedType === 'buergschaft') baseCount = Math.floor(baseCount * 0.2)
    } else if (!selectedAudience && !selectedPurpose && selectedType) {
      if (selectedType === 'zuschuss') baseCount = 63
      else if (selectedType === 'darlehen') baseCount = 38
      else if (selectedType === 'buergschaft') baseCount = 18
    }

    return Math.max(1, baseCount) // At least 1 result
  }

  const resultCount = getResultCount()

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
              <Link href="#" className="text-gray-700 hover:text-[#004A8F] text-sm font-medium">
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

      {/* Hero Section with Background Image */}
      <div
        className="relative h-[500px] bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=500&fit=crop')"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#004A8F]/80 to-[#004A8F]/60"></div>

        {/* Förderfinder Widget */}
        <div className="absolute bottom-0 left-0 right-0 transform translate-y-1/2">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="bg-[#003D5C] rounded-lg shadow-2xl p-6">
              <h2 className="text-white text-xl font-bold mb-4">Förderfinder</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-white text-sm mb-2">Förderzielgruppe</label>
                  <select
                    className="w-full px-3 py-2.5 bg-white border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#004A8F]"
                    value={selectedAudience}
                    onChange={(e) => setSelectedAudience(e.target.value)}
                  >
                    <option value="">Auswahl treffen</option>
                    <option value="privatperson">Privatperson</option>
                    <option value="unternehmen">Unternehmen</option>
                    <option value="kommunen">Kommunen</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white text-sm mb-2">Förderzweck</label>
                  <select
                    className="w-full px-3 py-2.5 bg-white border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#004A8F]"
                    value={selectedPurpose}
                    onChange={(e) => setSelectedPurpose(e.target.value)}
                  >
                    <option value="">Auswahl treffen</option>
                    <option value="weiterbildung">Weiterbildung</option>
                    <option value="existenzgruendung">Existenzgründung</option>
                    <option value="innovation">Innovation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white text-sm mb-2">Förderart</label>
                  <select
                    className="w-full px-3 py-2.5 bg-white border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#004A8F]"
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                  >
                    <option value="">Auswahl treffen</option>
                    <option value="zuschuss">Zuschuss</option>
                    <option value="darlehen">Darlehen</option>
                    <option value="buergschaft">Bürgschaft</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <Link
                    href={`/fordersuche?audience=${selectedAudience}&purpose=${selectedPurpose}&type=${selectedType}`}
                    className="w-full bg-[#004A8F] text-white px-6 py-2.5 rounded font-semibold hover:bg-[#003A7F] transition-all duration-200 text-center text-sm"
                  >
                    {resultCount} Ergebnisse anzeigen
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="pt-32 pb-16">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[#003D5C] mb-4">
              Die Demo Investitionsbank
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ihre Förderbank für die Region – Wir unterstützen Privatpersonen, Unternehmen und Kommunen
              mit maßgeschneiderten Förderprogrammen und Finanzierungen.
            </p>
          </div>

          {/* Quick Links with Images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=400&fit=crop')" }}></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Privatpersonen</h3>
                <p className="text-gray-600 mb-4">
                  Förderungen für Weiterbildung, Wohneigentum und persönliche Projekte
                </p>
                <Link href="/fordersuche" className="text-[#004A8F] hover:underline font-semibold flex items-center">
                  Mehr erfahren
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop')" }}></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Unternehmen</h3>
                <p className="text-gray-600 mb-4">
                  Kredite, Zuschüsse und Bürgschaften für Gründung, Wachstum und Innovation
                </p>
                <Link href="/fordersuche" className="text-[#004A8F] hover:underline font-semibold flex items-center">
                  Mehr erfahren
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop')" }}></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Öffentliche Einrichtungen</h3>
                <p className="text-gray-600 mb-4">
                  Infrastrukturförderung und kommunale Entwicklungsprogramme
                </p>
                <Link href="/fordersuche" className="text-[#004A8F] hover:underline font-semibold flex items-center">
                  Mehr erfahren
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* Aktuelles (News) Section */}
          <div className="mt-24">
            <h2 className="text-3xl font-bold text-[#003D5C] mb-8">Aktuelles</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* News Article 1 */}
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop')" }}></div>
                <div className="p-5">
                  <div className="text-xs text-gray-500 mb-2">15.11.2025</div>
                  <h3 className="text-base font-bold text-gray-900 mb-3 line-clamp-2">
                    IB-Servicetipp: Neue Förderrichtlinie für nachhaltige Unternehmensentwicklung
                  </h3>
                  <Link href="#" className="text-[#004A8F] hover:underline text-sm font-semibold flex items-center">
                    Mehr erfahren
                    <ChevronRight className="h-3 w-3 ml-1" />
                  </Link>
                </div>
              </div>

              {/* News Article 2 */}
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="bg-[#004A8F] p-8 h-48 flex items-center justify-center">
                  <div className="text-center">
                    <div className="bg-white/10 px-3 py-1 rounded text-white text-xs font-semibold mb-3 inline-block">
                      Veranstaltungen
                    </div>
                    <div className="text-white text-sm font-bold">
                      IB regional - Wir für Sie vor Ort in Bitterfeld-Wolfen
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-xs text-gray-500 mb-2">12.11.2025</div>
                  <Link href="#" className="text-[#004A8F] hover:underline text-sm font-semibold flex items-center">
                    alle Veranstaltungen
                    <ChevronRight className="h-3 w-3 ml-1" />
                  </Link>
                </div>
              </div>

              {/* News Article 3 */}
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop')" }}></div>
                <div className="p-5">
                  <div className="text-xs text-gray-500 mb-2">08.11.2025</div>
                  <h3 className="text-base font-bold text-gray-900 mb-3 line-clamp-2">
                    „Demo Region INVESTIERT": Zuschüsse für KMU ab Oktober wieder möglich
                  </h3>
                  <Link href="#" className="text-[#004A8F] hover:underline text-sm font-semibold flex items-center">
                    Mehr erfahren
                    <ChevronRight className="h-3 w-3 ml-1" />
                  </Link>
                </div>
              </div>

              {/* News Article 4 */}
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop')" }}></div>
                <div className="p-5">
                  <div className="text-xs text-gray-500 mb-2">05.11.2025</div>
                  <h3 className="text-base font-bold text-gray-900 mb-3 line-clamp-2">
                    Demo Region erreicht beim Bund Erleichterungen bei der Rückzahlung der Corona-Soforthilfen
                  </h3>
                  <Link href="#" className="text-[#004A8F] hover:underline text-sm font-semibold flex items-center">
                    Mehr erfahren
                    <ChevronRight className="h-3 w-3 ml-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Engagement Section */}
          <div className="mt-24 mb-16">
            <h2 className="text-3xl font-bold text-[#003D5C] mb-8">
              Stark für die Region, unser Engagement:
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {/* Engagement Card 1 */}
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-40 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=300&h=200&fit=crop')" }}></div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">
                    Investitionsbank Demo Region ermöglicht Ferienfreizeiten für Kinder und Jugendliche
                  </h3>
                  <Link href="#" className="text-[#004A8F] hover:underline text-xs font-semibold flex items-center">
                    Mehr erfahren
                    <ChevronRight className="h-3 w-3 ml-1" />
                  </Link>
                </div>
              </div>

              {/* Engagement Card 2 */}
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-40 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=300&h=200&fit=crop')" }}></div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">
                    Spendenübergabe ASB-Wünschewagen – Wenn Wünsche wahr werden
                  </h3>
                  <Link href="#" className="text-[#004A8F] hover:underline text-xs font-semibold flex items-center">
                    Mehr erfahren
                    <ChevronRight className="h-3 w-3 ml-1" />
                  </Link>
                </div>
              </div>

              {/* Engagement Card 3 */}
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-40 bg-[#007A3D] flex items-center justify-center">
                  <div className="text-center px-4">
                    <div className="text-white text-3xl font-bold mb-2">#ehrentrIBüne</div>
                    <div className="text-white text-xs">Dein Platz für dein Ehrenamt</div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">
                    Der SC Magdeburg und die Investitionsbank Demo Region verlängern ihre Partnerschaft
                  </h3>
                  <Link href="#" className="text-[#004A8F] hover:underline text-xs font-semibold flex items-center">
                    Mehr erfahren
                    <ChevronRight className="h-3 w-3 ml-1" />
                  </Link>
                </div>
              </div>

              {/* Engagement Card 4 */}
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-40 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=300&h=200&fit=crop')" }}></div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">
                    Jeder Ball ist eine neue Chance! Wie Inklusion in der Region wirkt!
                  </h3>
                  <Link href="#" className="text-[#004A8F] hover:underline text-xs font-semibold flex items-center">
                    Mehr erfahren
                    <ChevronRight className="h-3 w-3 ml-1" />
                  </Link>
                </div>
              </div>

              {/* Engagement Card 5 */}
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-40 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300&h=200&fit=crop')" }}></div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">
                    Strahlende Kinderaugen bei Spendenübergabe in der Kita Klatschmohn Erfurt
                  </h3>
                  <Link href="#" className="text-[#004A8F] hover:underline text-xs font-semibold flex items-center">
                    Mehr erfahren
                    <ChevronRight className="h-3 w-3 ml-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        {/* Auftraggeber Section */}
        <div className="bg-gray-50 py-8">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="flex items-start space-x-6">
              {/* German Federal Eagle Logo */}
              <div className="flex-shrink-0 flex items-start space-x-3">
                <svg width="60" height="80" viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Eagle */}
                  <g transform="translate(10, 0)">
                    <path d="M20 8 L18 12 L15 10 L14 14 L11 13 L10 17 L8 16 L8 20 L6 20 L7 24 L5 25 L6 28 L4 30 L6 32 L5 35 L7 36 L6 40 L8 40 L8 44 L10 43 L11 47 L14 46 L15 50 L18 48 L20 52 L22 48 L25 50 L26 46 L29 47 L30 43 L32 44 L32 40 L34 40 L33 36 L35 35 L34 32 L36 30 L34 28 L35 25 L33 24 L34 20 L32 20 L32 16 L30 17 L29 13 L26 14 L25 10 L22 12 L20 8 Z" fill="black"/>
                    <ellipse cx="20" cy="15" rx="3" ry="2" fill="white"/>
                    <path d="M17 22 L20 25 L23 22" stroke="white" strokeWidth="1" fill="none"/>
                    <path d="M15 28 L20 32 L25 28" stroke="white" strokeWidth="1" fill="none"/>
                    <path d="M12 35 L20 40 L28 35" stroke="white" strokeWidth="1" fill="none"/>
                  </g>
                  {/* Black-Red-Gold stripe */}
                  <rect x="0" y="0" width="4" height="27" fill="#000000"/>
                  <rect x="0" y="27" width="4" height="27" fill="#DD0000"/>
                  <rect x="0" y="54" width="4" height="26" fill="#FFCE00"/>
                </svg>
                <div>
                  <div className="text-xs font-semibold text-gray-900">Bundesministerium</div>
                  <div className="text-xs font-semibold text-gray-900">für Wirtschaft</div>
                  <div className="text-xs font-semibold text-gray-900">und Energie</div>
                </div>
              </div>
              <div className="text-sm text-gray-700">
                <div className="font-semibold mb-1">Auftraggeber</div>
                <div className="text-xs">Diese Förderung wird im Auftrag des</div>
                <div className="text-xs">Bundesministeriums für Wirtschaft und Energie</div>
                <div className="text-xs">durchgeführt.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Rating and Share Section */}
        <div className="bg-[#003D5C] text-white py-4">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm">Wie gefällt Ihnen diese Seite?</span>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} className="text-white hover:text-yellow-400 transition-colors">
                      <span className="text-xl">☆</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <button className="text-sm hover:underline">Drucken</button>
                <button className="text-sm hover:underline">Seite teilen</button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="bg-[#003D5C] text-white py-12">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="font-bold mb-4">Demo IB-Konzern</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="#" className="hover:underline">Newsroom</Link></li>
                  <li><Link href="#" className="hover:underline">Berichtsportal</Link></li>
                  <li><Link href="#" className="hover:underline">Investor Relations</Link></li>
                  <li><Link href="#" className="hover:underline">Demo IB Research</Link></li>
                  <li><Link href="#" className="hover:underline">Karriere</Link></li>
                  <li><Link href="#" className="hover:underline">Beschaffung</Link></li>
                  <li><Link href="#" className="hover:underline">Nachhaltigkeit</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-4">Demo IB Services</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="#" className="hover:underline">Aktuelle Zinskonditionen</Link></li>
                  <li><Link href="#" className="hover:underline">Merkblätter und Formulare</Link></li>
                  <li><Link href="#" className="hover:underline">Online-Kreditportal</Link></li>
                  <li><Link href="#" className="hover:underline">Download Center</Link></li>
                  <li><Link href="#" className="hover:underline">Demo IB-Newsletter</Link></li>
                  <li><Link href="#" className="hover:underline">Trägerrechner</Link></li>
                  <li><Link href="#" className="hover:underline">Service</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-4">Demo IB im Dialog</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="#" className="hover:underline">Kontakt</Link></li>
                  <li><Link href="#" className="hover:underline">Beschwerden</Link></li>
                  <li><Link href="#" className="hover:underline">Pressestelle</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-4">Folgen Sie uns auf:</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="#" className="hover:underline">Demo IB auf X</Link></li>
                  <li><Link href="#" className="hover:underline">Youtube</Link></li>
                  <li><Link href="#" className="hover:underline">Xing</Link></li>
                  <li><Link href="#" className="hover:underline">LinkedIn</Link></li>
                  <li><Link href="#" className="hover:underline">Instagram</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="bg-[#002B4D] text-white py-4">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm space-y-4 md:space-y-0">
              <div className="flex flex-wrap items-center gap-4">
                <Link href="#" className="hover:underline">Sitemap</Link>
                <Link href="#" className="hover:underline">Barrierefreiheit</Link>
                <Link href="#" className="hover:underline">Barriere melden</Link>
                <Link href="#" className="hover:underline">Datenschutz</Link>
                <Link href="#" className="hover:underline">Rechtliche Hinweise</Link>
                <Link href="#" className="hover:underline">Impressum</Link>
                <Link href="#" className="hover:underline">Pfändung-Warnung</Link>
                <Link href="#" className="hover:underline">Bildrechte</Link>
              </div>
              <div className="text-gray-400">
                © 2025 Demo IB, Frankfurt am Main
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
