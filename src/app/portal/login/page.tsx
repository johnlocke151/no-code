'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { ExternalLink, ArrowLeft, X, CreditCard, CheckCircle, Smartphone, Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const programId = searchParams.get('programId')

  const [showElsterModal, setShowElsterModal] = useState(false)
  const [showBundIDModal, setShowBundIDModal] = useState(false)
  const [selectedLoginMethod, setSelectedLoginMethod] = useState('certificate')
  const [showPassword, setShowPassword] = useState(false)
  const [certificateFile, setCertificateFile] = useState<File | null>(null)
  const [password, setPassword] = useState('')
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1)

  const handlePersonLogin = () => {
    setShowBundIDModal(true)
    setCurrentStep(1)
  }

  const handleCompanyLogin = () => {
    setShowElsterModal(true)
    setSelectedLoginMethod('certificate')
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setCertificateFile(file)
    }
  }

  const handleElsterLogin = () => {
    const redirectUrl = programId
      ? `/antrag/start?programId=${programId}`
      : '/portal/dashboard'
    router.push(redirectUrl)
  }

  const handleStartAuth = () => {
    setCurrentStep(2)

    setTimeout(() => {
      setCurrentStep(3)

      setTimeout(() => {
        const redirectUrl = programId
          ? `/antrag/start?programId=${programId}`
          : '/portal/dashboard'
        router.push(redirectUrl)
      }, 2000)
    }, 3000)
  }

  const handleCloseBundIDModal = () => {
    setShowBundIDModal(false)
    setCurrentStep(1)
  }

  const handleCloseElsterModal = () => {
    setShowElsterModal(false)
    setSelectedLoginMethod('certificate')
    setCertificateFile(null)
    setPassword('')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-5xl w-full">
        <div className="bg-[#004A8F] rounded-t-lg px-8 py-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-white/90 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm font-medium">Zurück zum Förderfinder</span>
          </Link>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded flex items-center justify-center">
              <span className="text-[#004A8F] font-bold text-lg">IB</span>
            </div>
            <span className="text-white font-semibold text-lg">Demo Investitionsbank</span>
          </div>
        </div>

        <div className="bg-white rounded-b-lg shadow-xl p-8">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              Anmelden im Kundenportal
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Melden Sie sich mit Ihrer digitalen Identität an. Beim ersten Login wird automatisch ein Konto für Sie erstellt.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-2xl border-2 border-gray-200 overflow-hidden hover:border-gray-300 transition-all flex flex-col">
              <div className="p-8 flex flex-col flex-1">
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

                <h2 className="text-2xl font-bold text-black mb-4">
                  Für Personen
                </h2>

                <p className="text-gray-900 mb-6 flex-1 text-base">
                  mit <strong className="text-black">Online-Ausweis</strong> oder <strong className="text-black">ELSTER-Zertifikat</strong> anmelden.
                </p>

                <button
                  onClick={handlePersonLogin}
                  className="w-full bg-[#475569] text-white px-6 py-4 rounded hover:bg-[#334155] transition-colors font-bold text-base flex items-center justify-center space-x-2 shadow-md"
                >
                  <ExternalLink className="h-5 w-5" />
                  <span>Anmelden</span>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-2xl border-2 border-gray-200 overflow-hidden hover:border-gray-300 transition-all flex flex-col">
              <div className="p-8 flex flex-col flex-1">
                <div className="mb-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="text-2xl font-bold text-black">
                      MEIN <span className="text-[#004A8F]">UNTERNEHMENS-</span>
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 h-8 bg-gray-400 rounded"></div>
                    <span className="text-2xl font-bold text-[#004A8F]">KONTO</span>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-black mb-4">
                  Für Unternehmen
                </h2>

                <p className="text-gray-900 mb-6 flex-1 text-base">
                  mit <strong className="text-black">ELSTER-Organisationszertifikat</strong> anmelden.
                </p>

                <button
                  onClick={handleCompanyLogin}
                  className="w-full bg-[#475569] text-white px-6 py-4 rounded hover:bg-[#334155] transition-colors font-bold text-base flex items-center justify-center space-x-2 shadow-md"
                >
                  <ExternalLink className="h-5 w-5" />
                  <span>Anmelden</span>
                </button>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-bold text-gray-900 mb-3">Wichtige Information</h3>
            <ul className="text-sm text-gray-700 space-y-2">
              <li>• Bei der ersten Anmeldung wird automatisch ein Konto für Sie erstellt</li>
              <li>• Ihre Daten werden sicher über die BundID-Infrastruktur übertragen</li>
              <li>• Nach erfolgreicher Anmeldung können Sie direkt Förderanträge stellen</li>
              <li>• Sie benötigen einen gültigen Online-Ausweis, ELSTER-Zertifikat oder ELSTER-Organisationszertifikat</li>
            </ul>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Fragen zur Anmeldung?{' '}
              <a
                href="mailto:support@demo-investitionsbank.de"
                className="text-[#004A8F] hover:underline font-medium"
              >
                Kontaktieren Sie unseren Support
              </a>
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <Link href="/impressum" className="hover:text-[#004A8F] transition-colors">
                Impressum
              </Link>
              <p>© 2025 Demo IB, Frankfurt am Main</p>
            </div>
          </div>
        </div>
      </div>

      {/* ELSTER Login Modal */}
      {showElsterModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleCloseElsterModal}
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <h2 className="text-2xl font-bold text-gray-900">Login-Optionen</h2>
              </div>
              <button
                onClick={handleCloseElsterModal}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Content with sidebar */}
            <div className="p-6">
              <div className="flex gap-6">
                {/* Left sidebar with login methods */}
                <div className="w-80 flex-shrink-0">
                  <div className="bg-white rounded-lg border border-gray-300 overflow-hidden">
                    <button
                      onClick={() => setSelectedLoginMethod('certificate')}
                      className={`w-full p-4 flex items-center gap-3 text-left transition-all ${
                        selectedLoginMethod === 'certificate'
                          ? 'bg-white border-l-4 border-l-[#8BC832]'
                          : 'border-l-4 border-l-transparent hover:bg-gray-50'
                      }`}
                    >
                      <svg className="w-8 h-8 text-[#0066CC]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z"/>
                        <path d="M13 13H8v-1h5v1zm0-2H8V9h5v2z"/>
                      </svg>
                      <span className="font-medium text-gray-900">Zertifikatsdatei</span>
                    </button>

                    <button
                      onClick={() => setSelectedLoginMethod('elster-secure')}
                      className={`w-full p-4 flex items-center gap-3 text-left transition-all ${
                        selectedLoginMethod === 'elster-secure'
                          ? 'bg-white border-l-4 border-l-[#8BC832]'
                          : 'border-l-4 border-l-transparent hover:bg-gray-50'
                      }`}
                    >
                      <svg className="w-8 h-8 text-[#0066CC]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                      </svg>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-900">ElsterSecure</span>
                        <span className="text-xs font-bold text-[#0066CC] bg-blue-50 px-2 py-0.5 rounded">(Neu)</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setSelectedLoginMethod('personalausweis')}
                      className={`w-full p-4 flex items-center gap-3 text-left transition-all ${
                        selectedLoginMethod === 'personalausweis'
                          ? 'bg-white border-l-4 border-l-[#8BC832]'
                          : 'border-l-4 border-l-transparent hover:bg-gray-50'
                      }`}
                    >
                      <svg className="w-8 h-8 text-[#0066CC]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                      <span className="font-medium text-gray-900">Personalausweis</span>
                    </button>

                    <button
                      onClick={() => setSelectedLoginMethod('sicherheitsstick')}
                      className={`w-full p-4 flex items-center gap-3 text-left transition-all ${
                        selectedLoginMethod === 'sicherheitsstick'
                          ? 'bg-white border-l-4 border-l-[#8BC832]'
                          : 'border-l-4 border-l-transparent hover:bg-gray-50'
                      }`}
                    >
                      <svg className="w-8 h-8 text-[#0066CC]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                      </svg>
                      <span className="font-medium text-gray-900">Sicherheitsstick</span>
                    </button>

                    <button
                      onClick={() => setSelectedLoginMethod('signaturkarte')}
                      className={`w-full p-4 flex items-center gap-3 text-left transition-all ${
                        selectedLoginMethod === 'signaturkarte'
                          ? 'bg-white border-l-4 border-l-[#8BC832]'
                          : 'border-l-4 border-l-transparent hover:bg-gray-50'
                      }`}
                    >
                      <svg className="w-8 h-8 text-[#0066CC]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
                      </svg>
                      <span className="font-medium text-gray-900">Signaturkarte</span>
                    </button>
                  </div>
                </div>

                {/* Main content area */}
                <div className="flex-1">
                  <div className="bg-white rounded-lg border border-gray-300 p-8">
                    {selectedLoginMethod === 'certificate' && (
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Zertifikatsdatei</h2>

                        <div className="mb-6">
                          <label className="block text-sm font-bold text-gray-900 mb-2">
                            Zertifikatsdatei
                          </label>
                          <div className="flex gap-2">
                            <div className="flex-1">
                              <input
                                type="file"
                                accept=".pfx,.p12"
                                onChange={handleFileChange}
                                className="hidden"
                                id="certificate-upload"
                              />
                              <div className="flex items-center justify-between w-full px-4 py-2 border-2 border-dashed border-gray-300 rounded">
                                <span className="text-gray-600 italic">
                                  {certificateFile ? certificateFile.name : 'Auswählen'}
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => document.getElementById('certificate-upload')?.click()}
                              type="button"
                              className="px-6 py-2 bg-[#0066CC] text-white rounded hover:bg-[#0052A3] transition-colors font-medium"
                            >
                              Durchsuchen
                            </button>
                          </div>
                        </div>

                        <div className="mb-6">
                          <label className="block text-sm font-bold text-gray-900 mb-2">
                            Passwort
                          </label>
                          <div className="relative">
                            <input
                              type={showPassword ? 'text' : 'password'}
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="Mindestens 8 Zeichen"
                              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] pr-12"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                            >
                              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                            </button>
                          </div>
                          {password.length > 0 && password.length < 8 && (
                            <p className="text-red-600 text-sm mt-1">Passwort muss mindestens 8 Zeichen lang sein</p>
                          )}
                        </div>

                        <button
                          onClick={handleElsterLogin}
                          disabled={!certificateFile || password.length < 8}
                          className="px-8 py-3 bg-[#0066CC] text-white rounded hover:bg-[#0052A3] transition-colors font-bold disabled:bg-gray-300 disabled:cursor-not-allowed"
                        >
                          Login
                        </button>

                        <div className="mt-8 pt-6 border-t border-gray-200">
                          <p className="text-[#0066CC] hover:underline cursor-pointer mb-2">
                            Zertifikatsdatei verloren oder Zertifikat abgelaufen?
                          </p>
                          <p className="text-[#0066CC] hover:underline cursor-pointer">
                            Passwort vergessen?
                          </p>
                        </div>

                        <div className="mt-8 bg-gray-50 rounded-lg p-6">
                          <h3 className="font-bold text-gray-900 mb-3">Wo finde ich meine heruntergeladene Zertifikatsdatei?</h3>
                          <p className="text-sm text-gray-700 mb-4">
                            Sie können auch nach der abgespeicherten Zertifikatsdatei suchen. Nutzen Sie dazu die Suche Ihres Betriebssystems (z. B. Windows) und geben Sie als Suchbegriff folgendes ein: *.pfx
                          </p>
                          <h3 className="font-bold text-gray-900 mb-2">Noch keine Zertifikatsdatei?</h3>
                          <p className="text-sm text-gray-700">
                            Hier <a href="#" className="text-[#0066CC] hover:underline font-medium">Benutzerkonto erstellen</a>.
                          </p>
                        </div>
                      </div>
                    )}

                    {selectedLoginMethod === 'elster-secure' && (
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">ElsterSecure</h2>

                        <div className="mb-6">
                          <h3 className="text-lg font-bold text-gray-900 mb-3">Login mit QR-Code</h3>
                          <p className="text-gray-700 mb-4">
                            Scannen Sie folgenden QR-Code mit der ElsterSecure-App.
                          </p>
                          <p className="text-sm text-gray-600 mb-6">
                            Login Versuch ist gültig bis 11:26 Uhr
                          </p>

                          <div className="flex justify-center mb-6">
                            <div className="w-64 h-64 bg-gray-200 rounded flex items-center justify-center">
                              <span className="text-gray-500">QR-Code</span>
                            </div>
                          </div>

                          <button className="w-full max-w-md mx-auto block px-6 py-3 bg-[#0066CC] text-white rounded hover:bg-[#0052A3] transition-colors font-bold">
                            ElsterSecure auf diesem Gerät nutzen
                          </button>

                          <p className="text-sm text-gray-600 text-center mt-4">
                            Bei Klicken des Links öffnet sich die auf diesem Gerät installierte App ElsterSecure.
                          </p>
                        </div>

                        <div className="mt-8 pt-6 border-t border-gray-200">
                          <p className="text-[#0066CC] hover:underline cursor-pointer mb-2">
                            Smartphone verloren?
                          </p>
                          <p className="text-[#0066CC] hover:underline cursor-pointer">
                            Zugriff auf Zugangsschlüssel nicht möglich?
                          </p>
                        </div>
                      </div>
                    )}

                    {selectedLoginMethod === 'personalausweis' && (
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Mit Personalausweis einloggen.</h2>

                        <div className="mb-6">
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

                        <div className="mt-8 pt-6 border-t border-gray-200">
                          <p className="text-[#0066CC] hover:underline cursor-pointer mb-2">
                            Personalausweis verloren?
                          </p>
                          <p className="text-[#0066CC] hover:underline cursor-pointer">
                            Passwort vergessen?
                          </p>
                        </div>
                      </div>
                    )}

                    {selectedLoginMethod === 'sicherheitsstick' && (
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Sicherheitsstick</h2>

                        <div className="mb-6">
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

                        <div className="mt-8 pt-6 border-t border-gray-200">
                          <p className="text-[#0066CC] hover:underline cursor-pointer mb-2">
                            Sicherheitsstick verloren?
                          </p>
                          <p className="text-[#0066CC] hover:underline cursor-pointer">
                            Passwort vergessen?
                          </p>
                        </div>
                      </div>
                    )}

                    {selectedLoginMethod === 'signaturkarte' && (
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Signaturkarte</h2>

                        <div className="mb-6">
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

                        <div className="mt-8 pt-6 border-t border-gray-200">
                          <p className="text-[#0066CC] hover:underline cursor-pointer mb-2">
                            Signaturkarte verloren?
                          </p>
                          <p className="text-[#0066CC] hover:underline cursor-pointer">
                            Passwort vergessen?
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
      )}

      {/* BundID Authentication Modal */}
      {showBundIDModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Ausweisen</h2>
              <button
                onClick={handleCloseBundIDModal}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Step Indicator */}
            <div className="px-6 pt-6">
              <div className="flex items-center justify-center space-x-4 mb-8">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 font-bold text-lg ${
                  currentStep >= 1 ? 'border-[#004A8F] bg-[#004A8F] text-white' : 'border-gray-300 text-gray-400'
                }`}>
                  1
                </div>
                <div className={`w-16 h-0.5 ${currentStep >= 2 ? 'bg-[#004A8F]' : 'bg-gray-300'}`}></div>
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 font-bold text-lg ${
                  currentStep >= 2 ? 'border-[#004A8F] bg-[#004A8F] text-white' : 'border-gray-300 text-gray-400'
                }`}>
                  2
                </div>
                <div className={`w-16 h-0.5 ${currentStep >= 3 ? 'bg-[#004A8F]' : 'bg-gray-300'}`}></div>
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 font-bold text-lg ${
                  currentStep >= 3 ? 'border-[#007A3D] bg-[#007A3D] text-white' : 'border-gray-300 text-gray-400'
                }`}>
                  3
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="px-6 pb-6">
              {/* Step 1: Checklist */}
              {currentStep === 1 && (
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
                    onClick={handleStartAuth}
                    className="w-full bg-[#475569] text-white px-6 py-3 rounded hover:bg-[#334155] transition-colors font-bold text-base"
                  >
                    WEITER MIT AUSWEISAPP
                  </button>
                </div>
              )}

              {/* Step 2: Authenticating */}
              {currentStep === 2 && (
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
              {currentStep === 3 && (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="w-20 h-20 bg-[#007A3D] rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Verifizierung erfolgreich!
                  </h3>
                  <p className="text-lg text-gray-600 text-center max-w-md">
                    Du wirst in das Kundenportal weitergeleitet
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
