'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { CheckCircle, AlertCircle, FileText, Building2, User, Users, Landmark, ArrowLeft } from 'lucide-react'
import { getDraft, submitDraft } from '@/lib/api/draftsService'
import { getProgramManifest } from '@/lib/mockApplicationData'
import { Draft } from '@/types/application-draft'

export default function ReviewPage() {
  const router = useRouter()
  const params = useParams()
  const draftId = params.draftId as string

  const [draft, setDraft] = useState<Draft | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [confirmations, setConfirmations] = useState<string[]>([])

  useEffect(() => {
    loadDraft()
  }, [draftId])

  const loadDraft = async () => {
    setIsLoading(true)
    try {
      const loadedDraft = await getDraft(draftId)
      if (!loadedDraft) {
        router.push('/portal/dashboard')
        return
      }
      setDraft(loadedDraft)
    } catch (err) {
      console.error('Failed to load draft', err)
    } finally {
      setIsLoading(false)
    }
  }

  const isProvisional = () => {
    if (!draft) return false

    const manifest = getProgramManifest(draft.programId)
    if (!manifest) return false

    // Check if evidence is missing or not verified
    if (draft.context.type === 'company') {
      const poaStatus = draft.evidence.companyPoA?.status || 'none'
      if (poaStatus !== 'verified' && !manifest.submissionPolicy.strictVerifiedOnly) {
        return true
      }
    }

    if (draft.context.type === 'third_person') {
      const idStatus = draft.evidence.thirdPersonId?.status || 'none'
      if (idStatus !== 'verified' && !manifest.submissionPolicy.strictVerifiedOnly) {
        return true
      }
    }

    return false
  }

  const handleSubmit = async () => {
    if (!draft) return

    // Validate confirmations
    if (confirmations.length === 0) {
      alert('Bitte bestätigen Sie die Richtigkeit Ihrer Angaben')
      return
    }

    setIsSubmitting(true)
    try {
      const result = await submitDraft(draftId, {
        confirm: confirmations,
        allowProvisional: isProvisional()
      })

      // Navigate to success page
      router.push(`/applications/${draftId}/success?ref=${result.submission.ref}&type=${result.submission.type}`)
    } catch (err) {
      console.error('Submission failed', err)
      alert(err instanceof Error ? err.message : 'Einreichung fehlgeschlagen')
    } finally {
      setIsSubmitting(false)
    }
  }

  const toggleConfirmation = (key: string) => {
    setConfirmations(prev =>
      prev.includes(key)
        ? prev.filter(k => k !== key)
        : [...prev, key]
    )
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#004A8F]"></div>
      </div>
    )
  }

  if (!draft) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Antrag nicht gefunden</h1>
          <button
            onClick={() => router.push('/portal/dashboard')}
            className="text-[#004A8F] hover:underline"
          >
            Zurück zum Portal
          </button>
        </div>
      </div>
    )
  }

  const manifest = getProgramManifest(draft.programId)
  if (!manifest) return null

  const provisional = isProvisional()

  const getContextIcon = () => {
    switch (draft.context.type) {
      case 'self': return User
      case 'company': return Building2
      case 'public_body': return Landmark
      case 'third_person': return Users
    }
  }

  const ContextIcon = getContextIcon()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900">{draft.programName}</h1>
              <p className="text-sm text-gray-500">Überprüfung und Einreichung</p>
            </div>
            <button
              onClick={() => router.push(`/applications/${draftId}/form`)}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Zurück zum Formular</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Provisional Banner */}
        {provisional && (
          <div className="mb-6 bg-yellow-50 border-2 border-yellow-400 rounded-lg p-6">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-900 mb-2">
                  Vorläufige Einreichung
                </h3>
                <p className="text-sm text-yellow-800 mb-3">
                  Ihre Einreichung wird als <strong>vorläufig</strong> markiert, da erforderliche Nachweise fehlen oder noch nicht vollständig verifiziert sind.
                </p>
                <ul className="text-sm text-yellow-800 space-y-1 list-disc list-inside">
                  {draft.context.type === 'company' && (draft.evidence.companyPoA?.status || 'none') !== 'verified' && (
                    <li>Vollmacht für Unternehmensantrag fehlt oder ist nicht verifiziert</li>
                  )}
                  {draft.context.type === 'third_person' && (draft.evidence.thirdPersonId?.status || 'none') !== 'verified' && (
                    <li>Ausweisdokument der dritten Person fehlt oder ist nicht verifiziert</li>
                  )}
                </ul>
                <p className="text-sm text-yellow-800 mt-3">
                  Sie können die fehlenden Nachweise später nachreichen.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Context Summary */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Antragsteller</h2>
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <ContextIcon className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">{draft.context.label}</p>
              {draft.context.companyData && (
                <div className="mt-2 text-sm text-gray-600">
                  <p><strong>Rechtsform:</strong> {draft.context.companyData.legalForm}</p>
                  <p><strong>Sitz:</strong> {draft.context.companyData.seat}</p>
                </div>
              )}
              {draft.context.thirdPersonData && (
                <div className="mt-2 text-sm text-gray-600">
                  <p><strong>Geburtsdatum:</strong> {draft.context.thirdPersonData.dateOfBirth}</p>
                </div>
              )}
            </div>
          </div>

          {/* Evidence Status */}
          {(draft.evidence.companyPoA || draft.evidence.thirdPersonId) && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Nachweise</h3>
              {draft.evidence.companyPoA && (
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Vollmacht</span>
                  <div className="flex items-center space-x-2">
                    {draft.evidence.companyPoA.status === 'verified' ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-yellow-600" />
                    )}
                    <span className="text-sm text-gray-600">
                      {draft.evidence.companyPoA.status === 'verified' ? 'Verifiziert' : 'Wird geprüft'}
                    </span>
                  </div>
                </div>
              )}
              {draft.evidence.thirdPersonId && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Ausweisdokument</span>
                  <div className="flex items-center space-x-2">
                    {draft.evidence.thirdPersonId.status === 'verified' ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-yellow-600" />
                    )}
                    <span className="text-sm text-gray-600">
                      {draft.evidence.thirdPersonId.status === 'verified' ? 'Verifiziert' : 'Wird geprüft'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Form Data Summary */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Formulardaten</h2>
          {draft.sections.map((section) => (
            <div key={section.key} className="mb-6 last:mb-0">
              <h3 className="font-medium text-gray-900 mb-3">{section.title}</h3>
              <div className="space-y-2">
                {section.fields.map((field) => {
                  const key = `${section.key}.${field.key}`
                  const value = draft.formData[key]

                  if (value === undefined || value === null || value === '') {
                    return (
                      <div key={field.key} className="flex items-start justify-between py-2 border-b border-gray-100">
                        <span className="text-sm text-gray-600">{field.label}</span>
                        <span className="text-sm text-gray-400 italic">Nicht ausgefüllt</span>
                      </div>
                    )
                  }

                  return (
                    <div key={field.key} className="flex items-start justify-between py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">{field.label}</span>
                      <span className="text-sm text-gray-900 font-medium max-w-md text-right">
                        {field.type === 'checkbox' ? (value ? 'Ja' : 'Nein') : value.toString()}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Confirmations */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Bestätigungen</h2>
          <div className="space-y-3">
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={confirmations.includes('accuracy')}
                onChange={() => toggleConfirmation('accuracy')}
                className="mt-1 w-4 h-4 text-[#004A8F] border-gray-300 rounded focus:ring-[#004A8F]"
              />
              <span className="text-sm text-gray-700">
                Ich bestätige, dass alle gemachten Angaben nach bestem Wissen und Gewissen wahrheitsgemäß sind.
              </span>
            </label>
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={confirmations.includes('terms')}
                onChange={() => toggleConfirmation('terms')}
                className="mt-1 w-4 h-4 text-[#004A8F] border-gray-300 rounded focus:ring-[#004A8F]"
              />
              <span className="text-sm text-gray-700">
                Ich habe die Teilnahmebedingungen und Datenschutzerklärung gelesen und akzeptiere diese.
              </span>
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={isSubmitting || confirmations.length < 2}
          className="w-full bg-gradient-to-r from-[#004A8F] to-[#0066B3] text-white py-4 px-6 rounded-xl hover:shadow-xl transition-all duration-200 font-semibold text-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Wird eingereicht...</span>
            </>
          ) : (
            <>
              <FileText className="w-5 h-5" />
              <span>
                {provisional ? 'Vorläufig einreichen' : 'Verbindlich einreichen'}
              </span>
            </>
          )}
        </button>
      </main>
    </div>
  )
}
