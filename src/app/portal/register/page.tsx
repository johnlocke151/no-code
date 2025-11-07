'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import {
  Mail,
  Lock,
  User,
  Phone,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  CheckCircle,
  Shield,
  Info,
} from 'lucide-react'
import { useAuth, useAuthActions } from '@/contexts/AuthContext'
import { useVariant } from '@/contexts/VariantContext'
import { VARIANTS, RegistrationVariant } from '@/types/variant'

export default function RegisterPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { state: authState } = useAuth()
  const { register: registerUser } = useAuthActions()
  const { state: variantState, trackEvent } = useVariant()

  const [formData, setFormData] = useState({
    salutation: 'HERR' as 'HERR' | 'FRAU' | 'DIVERS',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  })

  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const programId = searchParams.get('programId')
  const variantParam = (searchParams.get('variant') || variantState.variant) as RegistrationVariant
  const variantInfo = VARIANTS[variantParam]

  // Redirect if already authenticated
  useEffect(() => {
    if (authState.isAuthenticated && authState.user) {
      const redirectUrl = programId
        ? `/antrag/start?programId=${programId}`
        : '/portal'
      router.push(redirectUrl)
    }
  }, [authState.isAuthenticated, authState.user, programId, router])

  useEffect(() => {
    trackEvent('registration_started', { variant: variantParam, programId })
  }, [])

  const handleInputChange = (
    field: keyof typeof formData,
    value: string | boolean
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setError(null)
  }

  const handleSimpleRegistration = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Die Passwörter stimmen nicht überein.')
      setIsSubmitting(false)
      return
    }

    if (formData.password.length < 8) {
      setError('Das Passwort muss mindestens 8 Zeichen lang sein.')
      setIsSubmitting(false)
      return
    }

    if (!formData.acceptTerms) {
      setError('Bitte akzeptieren Sie die Nutzungsbedingungen.')
      setIsSubmitting(false)
      return
    }

    try {
      trackEvent('registration_form_submitted', {
        variant: 'A',
        programId,
      })

      await registerUser({
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        salutation: formData.salutation,
        phone: formData.phone || undefined,
      })

      trackEvent('registration_successful', {
        variant: 'A',
        registrationType: 'simple',
        programId,
      })

      // Redirect to portal or application start
      const redirectUrl = programId
        ? `/antrag/start?programId=${programId}`
        : '/portal'
      router.push(redirectUrl)
    } catch (err) {
      setError('Registrierung fehlgeschlagen. Bitte versuchen Sie es erneut.')
      trackEvent('registration_failed', {
        variant: 'A',
        error: 'registration_error',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleBundIDRegistration = () => {
    trackEvent('bundid_registration_clicked', { programId })

    // Simulate BundID redirect
    // In production, this would redirect to the actual BundID service
    alert(
      'BundID-Anmeldung wird gestartet...\n\nIn Produktion würden Sie jetzt zu BundID weitergeleitet.\n\nFür diese Demo simulieren wir die BundID-Registrierung.'
    )

    // For demo purposes, create a verified user
    setTimeout(() => {
      trackEvent('bundid_registration_successful', {
        programId,
        registrationType: 'bundid',
      })

      // Redirect with bundid success indicator
      router.push(`/portal/verify/bundid?success=true&programId=${programId || ''}`)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Back Link */}
        <Link
          href={`/portal/entry${programId ? `?programId=${programId}` : ''}`}
          className="inline-flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm font-medium">Zurück zur Auswahl</span>
        </Link>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-500 to-green-500 p-8 text-white">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mb-4">
              <User className="h-8 w-8" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Registrierung</h1>
            <p className="text-white/90 mb-4">
              {variantInfo.name} - {variantInfo.description}
            </p>
            <div className="bg-white/20 backdrop-blur-lg rounded-xl p-3 inline-block">
              <p className="text-sm font-medium">Option {variantParam}</p>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Variant Selection Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8">
              <div className="flex items-start space-x-3">
                <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-blue-900 font-medium mb-2">
                    Sie haben <strong>Option {variantParam}</strong> gewählt
                  </p>
                  <p className="text-xs text-blue-800">
                    {variantParam === 'A'
                      ? 'Nach der Registrierung müssen Sie Ihre Identität über BundID verifizieren, um Dokumente hochladen und Anträge einreichen zu können.'
                      : 'Mit BundID erfolgt die Identitätsverifizierung sofort während der Registrierung.'}
                  </p>
                </div>
              </div>
            </div>

            {variantParam === 'A' ? (
              // Option A: Simple Registration Form
              <>
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-red-800 font-medium">{error}</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSimpleRegistration} className="space-y-6">
                  {/* Salutation */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Anrede *
                    </label>
                    <select
                      value={formData.salutation}
                      onChange={(e) =>
                        handleInputChange('salutation', e.target.value)
                      }
                      required
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                    >
                      <option value="HERR">Herr</option>
                      <option value="FRAU">Frau</option>
                      <option value="DIVERS">Divers</option>
                    </select>
                  </div>

                  {/* Name Fields */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Vorname *
                      </label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) =>
                          handleInputChange('firstName', e.target.value)
                        }
                        required
                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                        placeholder="Max"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Nachname *
                      </label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) =>
                          handleInputChange('lastName', e.target.value)
                        }
                        required
                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                        placeholder="Mustermann"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      E-Mail-Adresse *
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                        <Mail className="h-5 w-5" />
                      </div>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                        className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                        placeholder="max.mustermann@beispiel.de"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Telefonnummer (optional)
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                        <Phone className="h-5 w-5" />
                      </div>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                        placeholder="+49 123 456789"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Passwort *
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                        <Lock className="h-5 w-5" />
                      </div>
                      <input
                        type="password"
                        value={formData.password}
                        onChange={(e) =>
                          handleInputChange('password', e.target.value)
                        }
                        required
                        className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                        placeholder="Mindestens 8 Zeichen"
                      />
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      Mindestens 8 Zeichen, enthält Buchstaben und Zahlen
                    </p>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Passwort bestätigen *
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                        <Lock className="h-5 w-5" />
                      </div>
                      <input
                        type="password"
                        value={formData.confirmPassword}
                        onChange={(e) =>
                          handleInputChange('confirmPassword', e.target.value)
                        }
                        required
                        className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                        placeholder="Passwort wiederholen"
                      />
                    </div>
                  </div>

                  {/* Terms */}
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={formData.acceptTerms}
                      onChange={(e) =>
                        handleInputChange('acceptTerms', e.target.checked)
                      }
                      required
                      className="mt-1 w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <label htmlFor="terms" className="text-sm text-slate-700">
                      Ich akzeptiere die{' '}
                      <Link
                        href="/terms"
                        className="text-emerald-600 hover:text-emerald-700 font-medium"
                      >
                        Nutzungsbedingungen
                      </Link>{' '}
                      und{' '}
                      <Link
                        href="/privacy"
                        className="text-emerald-600 hover:text-emerald-700 font-medium"
                      >
                        Datenschutzbestimmungen
                      </Link>
                      .
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-emerald-500 to-green-500 text-white px-6 py-4 rounded-xl font-bold hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <span>
                        {isSubmitting ? 'Registrierung läuft...' : 'Konto erstellen'}
                      </span>
                      {!isSubmitting && <ArrowRight className="h-5 w-5" />}
                    </div>
                  </button>
                </form>

                {/* Verification Info */}
                <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <div className="flex items-start space-x-3">
                    <Shield className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-amber-900 font-medium mb-1">
                        Nach der Registrierung
                      </p>
                      <p className="text-xs text-amber-800">
                        Sie können sofort mit dem Ausfüllen Ihrer Anträge beginnen. Um Dokumente
                        hochzuladen und Anträge einzureichen, müssen Sie sich über BundID
                        verifizieren.
                      </p>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              // Option B: BundID Registration
              <div className="py-8">
                <div className="text-center mb-8">
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Shield className="h-12 w-12 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">
                    BundID Registrierung
                  </h2>
                  <p className="text-lg text-slate-600 max-w-md mx-auto mb-8">
                    Registrieren Sie sich sicher und einfach mit BundID. Ihre Identität wird
                    sofort verifiziert.
                  </p>
                </div>

                {/* Benefits */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-4 bg-emerald-50 rounded-xl p-4">
                    <CheckCircle className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900">Sofortige Verifizierung</p>
                      <p className="text-sm text-slate-600">
                        Ihre Identität wird automatisch durch BundID bestätigt
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 bg-emerald-50 rounded-xl p-4">
                    <CheckCircle className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900">Höchste Sicherheit</p>
                      <p className="text-sm text-slate-600">
                        Staatlich geprüfte Identifizierung nach höchsten Standards
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 bg-emerald-50 rounded-xl p-4">
                    <CheckCircle className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900">Voller Zugriff</p>
                      <p className="text-sm text-slate-600">
                        Direkt nach der Registrierung können Sie alle Funktionen nutzen
                      </p>
                    </div>
                  </div>
                </div>

                {/* BundID Button */}
                <button
                  onClick={handleBundIDRegistration}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-5 rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all duration-200"
                >
                  <div className="flex items-center justify-center space-x-3">
                    <Shield className="h-6 w-6" />
                    <span>Mit BundID registrieren</span>
                    <ArrowRight className="h-6 w-6" />
                  </div>
                </button>

                <p className="text-xs text-slate-500 text-center mt-4">
                  Sie werden zu BundID weitergeleitet. Die Registrierung ist sicher und kostenlos.
                </p>
              </div>
            )}

            {/* Login Link */}
            <div className="mt-8 pt-8 border-t border-slate-200 text-center">
              <p className="text-slate-600 mb-4">Bereits registriert?</p>
              <Link
                href={`/portal/login${programId ? `?programId=${programId}` : ''}`}
                className="inline-flex items-center justify-center space-x-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors"
              >
                <span>Jetzt anmelden</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
