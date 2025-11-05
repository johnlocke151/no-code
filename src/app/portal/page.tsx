'use client'

import { useState } from 'react'
import Link from 'next/link'
import { User, FileText, MessageSquare, Settings, Search, ArrowRight, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { useAuth, useAuthActions } from '@/contexts/AuthContext'

export default function PortalPage() {
  const { state: authState } = useAuth()
  const { login, register, logout } = useAuthActions()

  const [showLoginForm, setShowLoginForm] = useState(false)
  const [showRegisterForm, setShowRegisterForm] = useState(false)
  const [loginData, setLoginData] = useState({ email: '', password: '' })
  const [registerData, setRegisterData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    salutation: 'HERR' as 'HERR' | 'FRAU' | 'DIVERS',
    phone: '',
  })
  const [acceptTerms, setAcceptTerms] = useState(false)

  // Mock user data
  const mockUser = {
    name: 'Max Mustermann',
    email: 'max.mustermann@email.de',
    applications: [
      {
        id: 'app_001',
        program: 'Demo WEITERBILDUNG',
        status: 'IN_PROGRESS',
        submittedAt: '2024-01-15',
        currentStep: 'Dokumentenprüfung'
      },
      {
        id: 'app_002',
        program: 'Digital Jetzt',
        status: 'APPROVED',
        submittedAt: '2023-12-10',
        currentStep: 'Bewilligt'
      }
    ],
    messages: [
      {
        id: 'msg_001',
        subject: 'Dokumente für Ihren Antrag erforderlich',
        preview: 'Für die Bearbeitung Ihres Antrags benötigen wir noch...',
        date: '2024-01-20',
        isRead: false
      },
      {
        id: 'msg_002',
        subject: 'Antrag Digital Jetzt bewilligt',
        preview: 'Wir freuen uns, Ihnen mitteilen zu können...',
        date: '2024-01-18',
        isRead: true
      }
    ]
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await login(loginData.email, loginData.password)
      setShowLoginForm(false)
    } catch (error) {
      console.error('Login failed:', error)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!acceptTerms) {
      alert('Bitte akzeptieren Sie die AGB und Datenschutzerklärung')
      return
    }
    try {
      await register(registerData)
      setShowRegisterForm(false)
    } catch (error) {
      console.error('Registration failed:', error)
    }
  }

  const handleLogout = () => {
    logout()
  }

  if (!authState.isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
        {/* Header */}
        <header className="border-b bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center space-x-4">
                <div className="h-10 w-10 rounded-lg bg-blue-600 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">IB</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">
                    Demo Investitionsbank
                  </h1>
                  <p className="text-sm text-gray-600">Kundenportal</p>
                </div>
              </Link>
              <Link href="/fordersuche" className="btn-secondary">
                Zurück zur Fördersuche
              </Link>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-12">
          {/* Welcome Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              IB-Kundenportal
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Verwalten Sie Ihre Förderanträge, verfolgen Sie den Bearbeitungsstand 
              und kommunizieren Sie direkt mit unseren Sachbearbeitern.
            </p>
          </div>

          {/* Main Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Login/Register Card */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="text-center mb-6">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <User className="h-8 w-8 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Registrieren / Anmelden
                </h2>
                <p className="text-gray-600">
                  Erstellen Sie ein Konto oder melden Sie sich an, um Ihre Anträge zu verwalten.
                </p>
              </div>

              {!showLoginForm && !showRegisterForm && (
                <div className="space-y-4">
                  <button 
                    onClick={() => setShowLoginForm(true)}
                    className="w-full btn-primary"
                  >
                    Anmelden
                  </button>
                  <button 
                    onClick={() => setShowRegisterForm(true)}
                    className="w-full btn-secondary"
                  >
                    Neues Konto erstellen
                  </button>
                </div>
              )}

              {/* Login Form */}
              {showLoginForm && (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="form-label">E-Mail</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="ihre.email@beispiel.de"
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="form-label">Passwort</label>
                    <input
                      type="password"
                      className="form-input"
                      placeholder="••••••••"
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      required
                    />
                  </div>
                  <div className="flex space-x-3">
                    <button type="submit" className="flex-1 btn-primary" disabled={authState.isLoading}>
                      {authState.isLoading ? 'Wird angemeldet...' : 'Anmelden'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowLoginForm(false)}
                      className="flex-1 btn-secondary"
                    >
                      Abbrechen
                    </button>
                  </div>
                  {authState.error && (
                    <div className="text-red-600 text-sm text-center">{authState.error}</div>
                  )}
                  <div className="text-center">
                    <a href="#" className="text-sm text-blue-600 hover:text-blue-800">
                      Passwort vergessen?
                    </a>
                  </div>
                </form>
              )}

              {/* Register Form */}
              {showRegisterForm && (
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="form-label">Anrede</label>
                    <select
                      className="form-input"
                      value={registerData.salutation}
                      onChange={(e) => setRegisterData({ ...registerData, salutation: e.target.value as 'HERR' | 'FRAU' | 'DIVERS' })}
                      required
                    >
                      <option value="HERR">Herr</option>
                      <option value="FRAU">Frau</option>
                      <option value="DIVERS">Divers</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="form-label">Vorname</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Max"
                        value={registerData.firstName}
                        onChange={(e) => setRegisterData({ ...registerData, firstName: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="form-label">Nachname</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Mustermann"
                        value={registerData.lastName}
                        onChange={(e) => setRegisterData({ ...registerData, lastName: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">E-Mail</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="ihre.email@beispiel.de"
                      value={registerData.email}
                      onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="form-label">Telefon (optional)</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="0391 1234567"
                      value={registerData.phone}
                      onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="form-label">Passwort</label>
                    <input
                      type="password"
                      className="form-input"
                      placeholder="••••••••"
                      value={registerData.password}
                      onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                      required
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="terms"
                      className="form-checkbox"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                    />
                    <label htmlFor="terms" className="text-sm text-gray-700">
                      Ich akzeptiere die <a href="#" className="text-blue-600 hover:text-blue-800">AGB</a> und <a href="#" className="text-blue-600 hover:text-blue-800">Datenschutzerklärung</a>
                    </label>
                  </div>
                  <div className="flex space-x-3">
                    <button type="submit" className="flex-1 btn-primary" disabled={authState.isLoading}>
                      {authState.isLoading ? 'Wird registriert...' : 'Registrieren'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowRegisterForm(false)}
                      className="flex-1 btn-secondary"
                    >
                      Abbrechen
                    </button>
                  </div>
                  {authState.error && (
                    <div className="text-red-600 text-sm text-center">{authState.error}</div>
                  )}
                </form>
              )}
            </div>

            {/* Direct Application Card */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="text-center mb-6">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <FileText className="h-8 w-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Zum Antragsverfahren
                </h2>
                <p className="text-gray-600">
                  Starten Sie direkt mit der Antragstellung, auch ohne vorherige Registrierung.
                </p>
              </div>

              <div className="space-y-4">
                <Link href="/fordersuche" className="w-full btn-primary inline-flex items-center justify-center space-x-2">
                  <Search className="h-5 w-5" />
                  <span>Förderung auswählen</span>
                </Link>
                <Link href="/antrag/start?programId=demo-weiterbildung" className="w-full btn-secondary inline-flex items-center justify-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Direkt zu WEITERBILDUNG</span>
                </Link>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Hinweis:</strong> Sie können auch ohne Registrierung einen Antrag stellen. 
                  Ihre Daten werden sicher gespeichert und Sie können sich später registrieren.
                </p>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Antragsverwaltung
              </h3>
              <p className="text-gray-600">
                Verwalten Sie alle Ihre Förderanträge an einem Ort und verfolgen Sie den Status.
              </p>
            </div>
            
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <MessageSquare className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Direkter Kontakt
              </h3>
              <p className="text-gray-600">
                Kommunizieren Sie direkt mit unseren Sachbearbeitern über das integrierte Nachrichtensystem.
              </p>
            </div>
            
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Status-Updates
              </h3>
              <p className="text-gray-600">
                Erhalten Sie automatische Benachrichtigungen über den Fortschritt Ihrer Anträge.
              </p>
            </div>
          </div>

          {/* Support Section */}
          <div className="bg-gray-50 rounded-xl p-8 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Benötigen Sie Hilfe?
            </h3>
            <p className="text-gray-600 mb-6">
              Unser Support-Team steht Ihnen gerne zur Verfügung.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:0800-123-4567" className="btn-primary">
                0391 56789-123
              </a>
              <a href="mailto:info@demo-investitionsbank.de" className="btn-secondary">
                E-Mail senden
              </a>
            </div>
          </div>
        </main>
      </div>
    )
  }

  // Logged in view
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-4">
              <div className="h-10 w-10 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">IB</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Kundenportal
                </h1>
                <p className="text-sm text-gray-600">Willkommen, {authState.user?.firstName} {authState.user?.lastName}</p>
              </div>
            </Link>
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900">
                <Settings className="h-5 w-5" />
              </button>
              <button onClick={handleLogout} className="btn-secondary">
                Abmelden
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Willkommen zurück, {authState.user?.firstName} {authState.user?.lastName}!
          </h1>
          <p className="text-gray-600">
            Hier finden Sie eine Übersicht über Ihre Anträge und Nachrichten.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link href="/fordersuche" className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Search className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Neue Förderung finden</h3>
                <p className="text-sm text-gray-600">Förderprogramme durchsuchen</p>
              </div>
            </div>
          </Link>

          <Link href="/antrag/start" className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Neuer Antrag</h3>
                <p className="text-sm text-gray-600">Förderantrag stellen</p>
              </div>
            </div>
          </Link>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <MessageSquare className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Nachrichten</h3>
                <p className="text-sm text-gray-600">{mockUser.messages.filter(m => !m.isRead).length} ungelesen</p>
              </div>
            </div>
          </div>
        </div>

        {/* Applications Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-xl font-semibold text-gray-900">Meine Anträge</h2>
            </div>
            <div className="p-6 space-y-4">
              {mockUser.applications.map((app) => (
                <div key={app.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{app.program}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      app.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                      app.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {app.status === 'APPROVED' ? 'Bewilligt' :
                       app.status === 'IN_PROGRESS' ? 'In Bearbeitung' : 'Entwurf'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    Eingereicht am: {new Date(app.submittedAt).toLocaleDateString('de-DE')}
                  </p>
                  <p className="text-sm text-gray-700 mb-3">
                    Status: {app.currentStep}
                  </p>
                  <button className="btn-secondary text-sm">
                    Details ansehen
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Messages Section */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-xl font-semibold text-gray-900">Nachrichten</h2>
            </div>
            <div className="p-6 space-y-4">
              {mockUser.messages.map((message) => (
                <div key={message.id} className={`border rounded-lg p-4 ${!message.isRead ? 'bg-blue-50 border-blue-200' : ''}`}>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className={`font-semibold ${!message.isRead ? 'text-blue-900' : 'text-gray-900'}`}>
                      {message.subject}
                    </h3>
                    {!message.isRead && (
                      <span className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full"></span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    {message.preview}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(message.date).toLocaleDateString('de-DE')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}