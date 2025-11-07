'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, Info } from 'lucide-react'
import { PreCheckWizard } from '@/components/ui/PreCheckWizard'

export default function HomePage() {
  const [showPreCheck, setShowPreCheck] = useState(false)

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
              <Link href="#" className="text-gray-700 hover:text-[#004A8F] text-sm font-medium bg-gray-100 px-4 py-2 rounded">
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
            <Link href="/" className="text-[#004A8F] hover:underline">Startseite</Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <Link href="#" className="text-[#004A8F] hover:underline">Unternehmen</Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <Link href="#" className="text-[#004A8F] hover:underline">Gründung und Nachfolge</Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <Link href="/fordersuche" className="text-[#004A8F] hover:underline">Förderprodukte</Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-700">Demo WEITERBILDUNG</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Program Badge */}
          <div className="inline-block bg-[#007A3D] text-white px-4 py-2 rounded mb-6">
            <span className="font-semibold">Kredit Nr. 067</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Demo WEITERBILDUNG
          </h1>

          <p className="text-xl text-gray-600 mb-12">
            Existenzgründung und Festigung im Neben- oder Vollerwerb
          </p>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2">
              {/* Das Wichtigste in Kürze */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Das Wichtigste in Kürze
                </h2>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="mr-3 text-gray-700">•</span>
                    <span className="text-gray-700">
                      ab <span className="font-semibold underline decoration-dotted cursor-help" title="Beispielkonditionen">3,40 %</span> p.a. effektiver Jahreszins
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-gray-700">•</span>
                    <span className="text-gray-700">Finanzierung von Investitionen und laufenden Kosten</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-gray-700">•</span>
                    <span className="text-gray-700">kein Eigenkapital erforderlich</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-gray-700">•</span>
                    <div className="flex items-center">
                      <span className="text-gray-700">bis zu zwei tilgungsfreie Jahre</span>
                      <Info className="h-4 w-4 text-[#004A8F] ml-2 cursor-help" title="Tilgungsfreie Anlaufjahre" />
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-gray-700">•</span>
                    <div className="flex items-center">
                      <span className="text-gray-700">leichter Kreditzugang: Demo IB übernimmt 80 % des Kreditrisikos</span>
                      <Info className="h-4 w-4 text-[#004A8F] ml-2 cursor-help" title="Haftungsfreistellung" />
                    </div>
                  </li>
                </ul>
              </div>

              {/* Accordion Sections */}
              <div className="space-y-4">
                <details className="border-t border-gray-300 pt-6 group">
                  <summary className="text-2xl font-bold text-[#004A8F] cursor-pointer flex items-center list-none">
                    <span className="text-3xl mr-4 group-open:hidden">+</span>
                    <span className="text-3xl mr-4 hidden group-open:inline">−</span>
                    Was fördern wir?
                  </summary>
                  <div className="mt-4 pl-12 text-gray-700 space-y-3">
                    <p>Wir fördern Investitionen und laufende Kosten für Existenzgründungen und -festigungen im Neben- oder Vollerwerb.</p>
                    <p className="font-semibold">Gefördert werden:</p>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>Investitionen in Anlagevermögen (z.B. Maschinen, Fahrzeuge)</li>
                      <li>Laufende Kosten der ersten Jahre</li>
                      <li>Betriebsmittel und Warenlager</li>
                      <li>Marketing- und Werbekosten</li>
                    </ul>
                  </div>
                </details>

                <details className="border-t border-gray-300 pt-6 group">
                  <summary className="text-2xl font-bold text-[#004A8F] cursor-pointer flex items-center list-none">
                    <span className="text-3xl mr-4 group-open:hidden">+</span>
                    <span className="text-3xl mr-4 hidden group-open:inline">−</span>
                    Wen fördern wir?
                  </summary>
                  <div className="mt-4 pl-12 text-gray-700 space-y-3">
                    <p>Wir fördern Existenzgründer, Freiberufler und kleine Unternehmen in Deutschland.</p>
                    <p className="font-semibold">Antragsberechtigt sind:</p>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>Existenzgründer im Voll- oder Nebenerwerb</li>
                      <li>Freiberufler und kleine Gewerbetreibende</li>
                      <li>Unternehmen bis 5 Jahre nach Gründung (Festigung)</li>
                      <li>Unternehmensnachfolger</li>
                    </ul>
                  </div>
                </details>

                <details className="border-t border-gray-300 pt-6 group">
                  <summary className="text-2xl font-bold text-[#004A8F] cursor-pointer flex items-center list-none">
                    <span className="text-3xl mr-4 group-open:hidden">+</span>
                    <span className="text-3xl mr-4 hidden group-open:inline">−</span>
                    Konditionen
                  </summary>
                  <div className="mt-4 pl-12 text-gray-700 space-y-3">
                    <p>Effektiver Jahreszins ab 3,40 % mit bis zu zwei tilgungsfreien Jahren.</p>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>Kredithöhe: bis zu 125.000 Euro</li>
                      <li>Laufzeit: 5 bis 20 Jahre</li>
                      <li>Tilgungsfreie Anlaufjahre: bis zu 2 Jahre</li>
                    </ul>
                  </div>
                </details>

                <details className="border-t border-b border-gray-300 pt-6 pb-6 group">
                  <summary className="text-2xl font-bold text-[#004A8F] cursor-pointer flex items-center list-none">
                    <span className="text-3xl mr-4 group-open:hidden">+</span>
                    <span className="text-3xl mr-4 hidden group-open:inline">−</span>
                    So funktioniert's
                  </summary>
                  <div className="mt-4 pl-12 text-gray-700 space-y-3">
                    <p>Stellen Sie Ihren Antrag bequem online oder über Ihre Hausbank.</p>
                    <ol className="list-decimal pl-6 space-y-2">
                      <li>Vorab-Check durchführen und Förderfähigkeit prüfen</li>
                      <li>Antrag online ausfüllen</li>
                      <li>Dokumente hochladen</li>
                      <li>Antrag einreichen und Bestätigung erhalten</li>
                    </ol>
                  </div>
                </details>
              </div>
            </div>

            {/* Right Column - Vorab-Check Box */}
            <div className="lg:col-span-1">
              <div className="sticky top-6 space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <div className="flex items-start space-x-3 mb-4">
                    <div className="w-8 h-8 bg-[#007A3D] rounded flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xl">✓</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        Erhalten Sie den Kredit?
                      </h3>
                      <p className="text-sm text-gray-700">
                        Mit wenigen Klicks finden Sie heraus, ob Sie die Voraussetzungen für die Förderung erfüllen.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowPreCheck(true)}
                    className="w-full bg-[#004A8F] text-white px-6 py-3 rounded hover:bg-[#003A7F] transition-colors font-medium flex items-center justify-start space-x-2 group"
                  >
                    <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    <span>Zum Vorab-Check</span>
                  </button>
                </div>
                <Link
                  href="/portal/login?programId=demo-weiterbildung"
                  className="block w-full bg-[#007A3D] text-white px-6 py-3 rounded hover:bg-[#006030] transition-colors font-medium text-center"
                >
                  Antrag stellen
                </Link>
              </div>
            </div>
          </div>

          {/* Formulare und Downloads */}
          <div className="mt-16 border-t border-gray-300 pt-12">
            <h2 className="text-3xl font-bold text-[#004A8F] mb-8 flex items-center">
              <span className="w-1 h-8 bg-[#004A8F] mr-4"></span>
              Formulare und Downloads
            </h2>

            <div className="space-y-4">
              <details className="border-t border-gray-300 pt-4 group">
                <summary className="text-lg font-bold text-[#004A8F] cursor-pointer flex items-center list-none hover:underline">
                  <span className="text-2xl mr-3 group-open:hidden">+</span>
                  <span className="text-2xl mr-3 hidden group-open:inline">−</span>
                  Formulare rund um den Antrag
                </summary>
                <div className="mt-6 pl-10">
                  <table className="w-full">
                    <thead className="bg-green-50">
                      <tr>
                        <th className="text-left p-3 font-semibold text-gray-900">Dokument</th>
                        <th className="text-right p-3 font-semibold text-gray-900">Bestellnummer</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      <tr className="border-t border-gray-200">
                        <td className="p-3">
                          <div className="text-gray-700 mb-1">Erklärung zur Größe Ihres Unternehmens</div>
                          <Link href="#" className="text-[#004A8F] hover:underline flex items-center">
                            Vereinfachte Selbsterklärung KMU
                          </Link>
                          <div className="text-xs text-gray-600 mt-1">(PDF, 111 KB, barrierefrei)</div>
                          <div className="text-xs text-gray-600">für eigenständige Unternehmen ohne Verflechtungen mit anderen Unternehmen</div>
                        </td>
                        <td className="p-3 text-right font-mono text-gray-700">600 000 0095</td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="p-3">
                          <div className="text-gray-700 mb-1">oder</div>
                          <Link href="#" className="text-[#004A8F] hover:underline flex items-center">
                            Selbsterklärung KMU (Anlagen 3-5) mit Merkblatt KMU-Definition
                          </Link>
                          <div className="text-xs text-gray-600 mt-1">(PDF, 482 KB, nicht barrierefrei)</div>
                        </td>
                        <td className="p-3 text-right font-mono text-gray-700">600 000 0196</td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="p-3">
                          <Link href="#" className="text-[#004A8F] hover:underline flex items-center">
                            De-minimis-Erklärung
                          </Link>
                          <div className="text-xs text-gray-600 mt-1">(PDF, 272 KB, barrierefrei)</div>
                          <div className="text-xs text-gray-600">Information über bereits bezogene Beihilfen</div>
                        </td>
                        <td className="p-3 text-right font-mono text-gray-700">600 000 0075</td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="p-3">
                          <Link href="#" className="text-[#004A8F] hover:underline flex items-center">
                            Selbsterklärung zum Franchise-Vorhaben
                          </Link>
                          <div className="text-xs text-gray-600 mt-1">(PDF, 154 KB, nicht barrierefrei)</div>
                        </td>
                        <td className="p-3 text-right font-mono text-gray-700">600 000 0096 (alt 140 945)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </details>

              <details className="border-t border-gray-300 pt-4 group">
                <summary className="text-lg font-bold text-[#004A8F] cursor-pointer flex items-center list-none hover:underline">
                  <span className="text-2xl mr-3 group-open:hidden">+</span>
                  <span className="text-2xl mr-3 hidden group-open:inline">−</span>
                  Weitere Formulare
                </summary>
                <div className="mt-4 pl-10 text-gray-700">
                  <p>Weitere Formulare und Unterlagen werden hier bereitgestellt.</p>
                </div>
              </details>

              <details className="border-t border-gray-300 pt-4 group">
                <summary className="text-lg font-bold text-[#004A8F] cursor-pointer flex items-center list-none hover:underline">
                  <span className="text-2xl mr-3 group-open:hidden">+</span>
                  <span className="text-2xl mr-3 hidden group-open:inline">−</span>
                  Merkblätter und Richtlinien
                </summary>
                <div className="mt-6 pl-10">
                  <table className="w-full">
                    <thead className="bg-green-50">
                      <tr>
                        <th className="text-left p-3 font-semibold text-gray-900">Dokument</th>
                        <th className="text-right p-3 font-semibold text-gray-900">Bestellnummer</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      <tr className="border-t border-gray-200">
                        <td className="p-3">
                          <Link href="#" className="text-[#004A8F] hover:underline flex items-center">
                            Merkblatt ERP-Gründerkredit - Startgeld
                          </Link>
                          <div className="text-xs text-gray-600 mt-1">(PDF, 189 KB, barrierefrei)</div>
                        </td>
                        <td className="p-3 text-right font-mono text-gray-700">600 000 2258</td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="p-3">
                          <Link href="#" className="text-[#004A8F] hover:underline flex items-center">
                            Allgemeines Merkblatt zu Beihilfen
                          </Link>
                          <div className="text-xs text-gray-600 mt-1">(PDF, 312 KB, barrierefrei)</div>
                        </td>
                        <td className="p-3 text-right font-mono text-gray-700">600 000 0065</td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="p-3">
                          <Link href="#" className="text-[#004A8F] hover:underline flex items-center">
                            Checkliste für die Risikoprüfung
                          </Link>
                          <div className="text-xs text-gray-600 mt-1">(HTML, 156 KB)</div>
                        </td>
                        <td className="p-3 text-right"></td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="p-3">
                          <Link href="#" className="text-[#004A8F] hover:underline flex items-center">
                            Datenliste subventionserhebliche Tatsachen
                          </Link>
                          <div className="text-xs text-gray-600 mt-1">(PDF, 130 KB, barrierefrei)</div>
                        </td>
                        <td className="p-3 text-right font-mono text-gray-700">600 000 4933</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </details>

              <details className="border-t border-gray-300 pt-4 group">
                <summary className="text-lg font-bold text-[#004A8F] cursor-pointer flex items-center list-none hover:underline">
                  <span className="text-2xl mr-3 group-open:hidden">+</span>
                  <span className="text-2xl mr-3 hidden group-open:inline">−</span>
                  Allgemeine Bestimmungen/Bedingungen
                </summary>
                <div className="mt-4 pl-10 text-gray-700">
                  <p>Allgemeine Geschäftsbedingungen und Bestimmungen zur Förderung.</p>
                </div>
              </details>

              <details className="border-t border-b border-gray-300 pt-4 pb-4 group">
                <summary className="text-lg font-bold text-[#004A8F] cursor-pointer flex items-center list-none hover:underline">
                  <span className="text-2xl mr-3 group-open:hidden">+</span>
                  <span className="text-2xl mr-3 hidden group-open:inline">−</span>
                  Datenschutzhinweise
                </summary>
                <div className="mt-4 pl-10 text-gray-700">
                  <p>Informationen zum Datenschutz und zur Verarbeitung Ihrer Daten.</p>
                </div>
              </details>
            </div>
          </div>

          {/* Beispiele */}
          <div className="mt-16 border-t border-gray-300 pt-12">
            <h2 className="text-3xl font-bold text-[#004A8F] mb-4 flex items-center">
              <span className="w-1 h-8 bg-[#004A8F] mr-4"></span>
              Beispiele
            </h2>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Erfolgreich investieren mit dem ERP-Gründerkredit – StartGeld
            </h3>
            <p className="text-gray-700 mb-8">
              Die folgenden Investitionsbeispiele zeigen, wie Sie den ERP-Gründerkredit – StartGeld nutzen können. Bitte beachten Sie: Die Beispiele dienen lediglich zur Orientierung. Weitere Informationen und genaue Konditionen erfahren Sie im Gespräch mit Ihrem Bankberater.
            </p>

            <div className="space-y-4">
              <details className="border-t border-gray-300 pt-4 group">
                <summary className="text-lg font-bold text-[#004A8F] cursor-pointer flex items-center list-none hover:underline">
                  <span className="text-2xl mr-3 group-open:hidden">+</span>
                  <span className="text-2xl mr-3 hidden group-open:inline">−</span>
                  Physiotherapeut macht sich selbstständig
                </summary>
                <div className="mt-4 pl-10 text-gray-700">
                  <p>Ein Physiotherapeut eröffnet eine eigene Praxis und finanziert die Erstausstattung mit Behandlungsliegen, Geräten und Büroausstattung über den ERP-Gründerkredit.</p>
                </div>
              </details>

              <details className="border-t border-gray-300 pt-4 group">
                <summary className="text-lg font-bold text-[#004A8F] cursor-pointer flex items-center list-none hover:underline">
                  <span className="text-2xl mr-3 group-open:hidden">+</span>
                  <span className="text-2xl mr-3 hidden group-open:inline">−</span>
                  Schornsteinfeger gründet Unternehmen und übernimmt Kehrbezirk
                </summary>
                <div className="mt-4 pl-10 text-gray-700">
                  <p>Ein Schornsteinfegermeister übernimmt einen Kehrbezirk und finanziert Fahrzeuge, Werkzeug und die Geschäftsausstattung.</p>
                </div>
              </details>

              <details className="border-t border-b border-gray-300 pt-4 pb-4 group">
                <summary className="text-lg font-bold text-[#004A8F] cursor-pointer flex items-center list-none hover:underline">
                  <span className="text-2xl mr-3 group-open:hidden">+</span>
                  <span className="text-2xl mr-3 hidden group-open:inline">−</span>
                  Friseurmeisterin eröffnet eigenen Salon
                </summary>
                <div className="mt-4 pl-10 text-gray-700">
                  <p>Eine Friseurmeisterin eröffnet ihren eigenen Salon und finanziert Einrichtung, Waschbecken, Styling-Stühle und Erstausstattung mit Produkten.</p>
                </div>
              </details>
            </div>
          </div>

          {/* Häufige Fragen */}
          <div className="mt-16 border-t border-gray-300 pt-12 mb-16">
            <h2 className="text-3xl font-bold text-[#004A8F] mb-4 flex items-center">
              <span className="w-1 h-8 bg-[#004A8F] mr-4"></span>
              Häufige Fragen
            </h2>
            <p className="text-gray-700 mb-8">
              Hier finden Sie schnell Antworten auf die wichtigsten Fragen.
            </p>

            <div className="space-y-4">
              <details className="border-t border-gray-300 pt-4 group">
                <summary className="text-lg font-bold text-[#004A8F] cursor-pointer flex items-center list-none hover:underline">
                  <span className="text-2xl mr-3 group-open:hidden">+</span>
                  <span className="text-2xl mr-3 hidden group-open:inline">−</span>
                  Benötige ich einen Businessplan um den Antrag zu stellen?
                </summary>
                <div className="mt-4 pl-10 text-gray-700">
                  <p>Ja, für die Antragstellung wird in der Regel ein aussagekräftiger Businessplan benötigt. Dieser sollte Ihr Geschäftsmodell, Marktanalyse, Finanzplanung und Ihre persönliche Qualifikation darstellen.</p>
                </div>
              </details>

              <details className="border-t border-gray-300 pt-4 group">
                <summary className="text-lg font-bold text-[#004A8F] cursor-pointer flex items-center list-none hover:underline">
                  <span className="text-2xl mr-3 group-open:hidden">+</span>
                  <span className="text-2xl mr-3 hidden group-open:inline">−</span>
                  Wie lange dauert die Bearbeitung meines Antrags?
                </summary>
                <div className="mt-4 pl-10 text-gray-700">
                  <p>Die durchschnittliche Bearbeitungszeit beträgt 2-4 Wochen nach Eingang aller erforderlichen Unterlagen.</p>
                </div>
              </details>

              <details className="border-t border-b border-gray-300 pt-4 pb-4 group">
                <summary className="text-lg font-bold text-[#004A8F] cursor-pointer flex items-center list-none hover:underline">
                  <span className="text-2xl mr-3 group-open:hidden">+</span>
                  <span className="text-2xl mr-3 hidden group-open:inline">−</span>
                  Kann ich mehrere Förderungen kombinieren?
                </summary>
                <div className="mt-4 pl-10 text-gray-700">
                  <p>Ja, grundsätzlich ist eine Kombination mit anderen Förderprogrammen möglich. Bitte beachten Sie dabei die jeweiligen Förderbedingungen und sprechen Sie mit Ihrem Bankberater.</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </main>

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
              {/* Demo IB-Konzern */}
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

              {/* Demo IB Services */}
              <div>
                <h3 className="font-bold mb-4">Demo IB Services</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="#" className="hover:underline">Aktuelle Zinskonditionen</Link></li>
                  <li><Link href="#" className="hover:underline">Merkblätter und Formulare</Link></li>
                  <li><Link href="#" className="hover:underline">Online-Kreditportal</Link></li>
                  <li><Link href="#" className="hover:underline">Download Center</Link></li>
                  <li><Link href="#" className="hover:underline">Demo IB-Newsdienste</Link></li>
                  <li><Link href="#" className="hover:underline">Tilgungsrechner</Link></li>
                  <li><Link href="#" className="hover:underline">Service</Link></li>
                </ul>
              </div>

              {/* Demo IB im Dialog */}
              <div>
                <h3 className="font-bold mb-4">Demo IB im Dialog</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="#" className="hover:underline">Kontakt</Link></li>
                  <li><Link href="#" className="hover:underline">Beschwerden</Link></li>
                  <li><Link href="#" className="hover:underline">Pressestelle</Link></li>
                </ul>
              </div>

              {/* Folgen Sie uns auf */}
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
        <div className="bg-[#002A42] text-white py-6">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="flex flex-wrap items-center justify-between text-xs gap-4">
              <div className="text-gray-400">
                2025 Demo IB, Frankfurt am Main
              </div>
              <div className="flex flex-wrap gap-6">
                <Link href="#" className="hover:underline">Sitemap</Link>
                <Link href="#" className="hover:underline">Barrierefreiheit</Link>
                <Link href="#" className="hover:underline">Barriere melden</Link>
                <Link href="#" className="hover:underline">Datenschutz</Link>
                <Link href="#" className="hover:underline">Rechtliche Hinweise</Link>
                <Link href="#" className="hover:underline">Impressum</Link>
                <Link href="#" className="hover:underline">Phishing-Warnung</Link>
                <Link href="#" className="hover:underline">Bildrechte</Link>
              </div>
              <button className="text-white hover:underline flex items-center">
                <span className="mr-2">↑</span>
                Zum Seitenanfang
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Pre-Check Modal */}
      {showPreCheck && (
        <PreCheckWizard
          programId="demo-weiterbildung"
          onClose={() => setShowPreCheck(false)}
          isFullScreen={true}
        />
      )}
    </div>
  )
}
