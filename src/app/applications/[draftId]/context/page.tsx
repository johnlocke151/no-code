'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { ArrowRight, Building2, User, Landmark, Users } from 'lucide-react'
import { getDraft, updateContext } from '@/lib/api/draftsService'
import { getProgramManifest } from '@/lib/mockApplicationData'
import { Draft, ContextType } from '@/types/application-draft'
import { EvidenceUpload } from '@/components/applications/EvidenceUpload'

export default function ContextSelectionPage() {
  const router = useRouter()
  const params = useParams()
  const draftId = params.draftId as string

  const [draft, setDraft] = useState<Draft | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [selectedContext, setSelectedContext] = useState<ContextType>('self')
  const [companyData, setCompanyData] = useState({
    name: '',
    legalForm: '',
    seat: ''
  })
  const [thirdPersonData, setThirdPersonData] = useState({
    fullName: '',
    dateOfBirth: ''
  })
  const [evidenceFiles, setEvidenceFiles] = useState<{
    companyPoAFileId?: string
    thirdPersonIdFrontFileId?: string
    thirdPersonIdBackFileId?: string
  }>({})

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
      setSelectedContext(loadedDraft.context.type)

      // Load existing data if available
      if (loadedDraft.context.companyData) {
        setCompanyData(loadedDraft.context.companyData)
      }
      if (loadedDraft.context.thirdPersonData) {
        setThirdPersonData(loadedDraft.context.thirdPersonData)
      }
      if (loadedDraft.evidence.companyPoA?.fileId) {
        setEvidenceFiles(prev => ({
          ...prev,
          companyPoAFileId: loadedDraft.evidence.companyPoA!.fileId
        }))
      }
      if (loadedDraft.evidence.thirdPersonId?.fileIdFront) {
        setEvidenceFiles(prev => ({
          ...prev,
          thirdPersonIdFrontFileId: loadedDraft.evidence.thirdPersonId!.fileIdFront,
          thirdPersonIdBackFileId: loadedDraft.evidence.thirdPersonId!.fileIdBack
        }))
      }
    } catch (err) {
      console.error('Failed to load draft', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleContinue = async () => {
    if (!draft) return

    // Validate required fields
    if (selectedContext === 'company') {
      if (!companyData.name || !companyData.legalForm || !companyData.seat) {
        alert('Bitte füllen Sie alle Unternehmensfelder aus')
        return
      }
    }

    if (selectedContext === 'third_person') {
      if (!thirdPersonData.fullName || !thirdPersonData.dateOfBirth) {
        alert('Bitte füllen Sie alle Felder zur dritten Person aus')
        return
      }
    }

    setIsSaving(true)
    try {
      await updateContext(draftId, {
        type: selectedContext,
        newSubject: selectedContext === 'company' ? companyData : selectedContext === 'third_person' ? thirdPersonData : undefined,
        evidence: evidenceFiles
      })

      // Navigate to form
      router.push(`/applications/${draftId}/form`)
    } catch (err) {
      console.error('Failed to update context', err)
      alert('Fehler beim Speichern')
    } finally {
      setIsSaving(false)
    }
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

  const contextOptions = [
    {
      type: 'self' as ContextType,
      icon: User,
      title: 'Privatperson',
      description: 'Ich stelle den Antrag für mich selbst',
      enabled: manifest.allows.includes('self')
    },
    {
      type: 'company' as ContextType,
      icon: Building2,
      title: 'Unternehmen',
      description: 'Ich stelle den Antrag für ein Unternehmen',
      enabled: manifest.allows.includes('company')
    },
    {
      type: 'public_body' as ContextType,
      icon: Landmark,
      title: 'Öffentliche Einrichtung',
      description: 'Ich stelle den Antrag für eine öffentliche Einrichtung',
      enabled: manifest.allows.includes('public_body')
    },
    {
      type: 'third_person' as ContextType,
      icon: Users,
      title: 'Dritte Person',
      description: 'Ich stelle den Antrag für eine andere Person',
      enabled: manifest.allows.includes('third_person')
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#004A8F] via-[#0066B3] to-[#0088CC]">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900">{draft.programName}</h1>
              <p className="text-sm text-gray-500">Schritt 1: Kontext festlegen</p>
            </div>
            <button
              onClick={() => router.push('/portal/dashboard')}
              className="text-gray-600 hover:text-gray-900 text-sm font-medium"
            >
              Abbrechen
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Für wen stellen Sie den Antrag?
              </h2>
              <p className="text-gray-600">
                Wählen Sie die passende Option aus. Sie können diese Auswahl später nicht mehr ändern.
              </p>
            </div>

            {/* Context Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {contextOptions.filter(opt => opt.enabled).map((option) => {
                const Icon = option.icon
                const isSelected = selectedContext === option.type

                return (
                  <button
                    key={option.type}
                    onClick={() => setSelectedContext(option.type)}
                    disabled={!option.enabled}
                    className={`p-6 rounded-xl border-2 text-left transition-all ${
                      isSelected
                        ? 'border-[#004A8F] bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    } ${!option.enabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isSelected ? 'bg-[#004A8F] text-white' : 'bg-gray-100 text-gray-600'
                      }`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{option.title}</h3>
                        <p className="text-sm text-gray-600">{option.description}</p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Company Details */}
            {selectedContext === 'company' && (
              <div className="mb-8 p-6 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-4">Unternehmensdaten</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Unternehmensname *
                    </label>
                    <input
                      type="text"
                      value={companyData.name}
                      onChange={(e) => setCompanyData({ ...companyData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                      placeholder="z.B. Tech Innovation GmbH"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Rechtsform *
                    </label>
                    <input
                      type="text"
                      value={companyData.legalForm}
                      onChange={(e) => setCompanyData({ ...companyData, legalForm: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                      placeholder="z.B. GmbH"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Sitz *
                    </label>
                    <input
                      type="text"
                      value={companyData.seat}
                      onChange={(e) => setCompanyData({ ...companyData, seat: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                      placeholder="z.B. Berlin"
                    />
                  </div>
                </div>

                {/* Power of Attorney Upload */}
                <div className="mt-6">
                  <EvidenceUpload
                    type="companyPoA"
                    existing={draft.evidence.companyPoA}
                    onUpload={(files) => {
                      setEvidenceFiles(prev => ({
                        ...prev,
                        companyPoAFileId: files.fileId
                      }))
                    }}
                    onRemove={() => {
                      setEvidenceFiles(prev => ({
                        ...prev,
                        companyPoAFileId: undefined
                      }))
                    }}
                  />
                </div>
              </div>
            )}

            {/* Third Person Details */}
            {selectedContext === 'third_person' && (
              <div className="mb-8 p-6 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-4">Angaben zur Person</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Vollständiger Name *
                    </label>
                    <input
                      type="text"
                      value={thirdPersonData.fullName}
                      onChange={(e) => setThirdPersonData({ ...thirdPersonData, fullName: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                      placeholder="z.B. Max Mustermann"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Geburtsdatum *
                    </label>
                    <input
                      type="date"
                      value={thirdPersonData.dateOfBirth}
                      onChange={(e) => setThirdPersonData({ ...thirdPersonData, dateOfBirth: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004A8F] focus:border-transparent"
                    />
                  </div>
                </div>

                {/* ID Upload */}
                <div className="mt-6">
                  <EvidenceUpload
                    type="thirdPersonId"
                    existing={draft.evidence.thirdPersonId}
                    onUpload={(files) => {
                      setEvidenceFiles(prev => ({
                        ...prev,
                        thirdPersonIdFrontFileId: files.fileIdFront,
                        thirdPersonIdBackFileId: files.fileIdBack
                      }))
                    }}
                    onRemove={() => {
                      setEvidenceFiles(prev => ({
                        ...prev,
                        thirdPersonIdFrontFileId: undefined,
                        thirdPersonIdBackFileId: undefined
                      }))
                    }}
                  />
                </div>
              </div>
            )}

            {/* Info Box */}
            <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Hinweis:</strong> Sie können auch ohne Nachweise fortfahren.
                Ihre Einreichung wird dann als vorläufig markiert und Sie können die Nachweise später ergänzen.
              </p>
            </div>

            {/* Continue Button */}
            <button
              onClick={handleContinue}
              disabled={isSaving}
              className="w-full bg-gradient-to-r from-[#004A8F] to-[#0066B3] text-white py-4 px-6 rounded-xl hover:shadow-xl transition-all duration-200 font-semibold text-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {isSaving ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Speichern...</span>
                </>
              ) : (
                <>
                  <span>Weiter zum Formular</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
