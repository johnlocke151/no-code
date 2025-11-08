'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { ChevronRight, Save, X, CheckCircle, AlertCircle } from 'lucide-react'
import { getDraft, updateSections } from '@/lib/api/draftsService'
import { Draft } from '@/types/application-draft'
import { FormField } from '@/components/ui/FormField'

export default function ApplicationFormPage() {
  const router = useRouter()
  const params = useParams()
  const draftId = params.draftId as string

  const [draft, setDraft] = useState<Draft | null>(null)
  const [activeSection, setActiveSection] = useState<number>(0)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState<Record<string, any>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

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
      setFormData(loadedDraft.formData || {})
    } catch (err) {
      console.error('Failed to load draft', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleFieldChange = (sectionKey: string, fieldKey: string, value: any) => {
    const key = `${sectionKey}.${fieldKey}`
    setFormData(prev => ({ ...prev, [key]: value }))

    // Clear error for this field
    if (errors[key]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[key]
        return newErrors
      })
    }
  }

  const handleSave = async () => {
    if (!draft) return

    setIsSaving(true)
    try {
      const changes = Object.entries(formData).map(([key, value]) => {
        const [sectionKey, fieldKey] = key.split('.')
        return { sectionKey, fieldKey, value }
      })

      await updateSections(draftId, { changes })

      // Reload draft to get updated state
      await loadDraft()
    } catch (err) {
      console.error('Save failed', err)
    } finally {
      setIsSaving(false)
    }
  }

  const handleExit = () => {
    router.push('/portal/dashboard')
  }

  const validateCurrentSection = () => {
    if (!draft) return false

    const section = draft.sections[activeSection]
    const newErrors: Record<string, string> = {}
    let isValid = true

    section.fields.forEach(field => {
      if (field.required) {
        const key = `${section.key}.${field.key}`
        const value = formData[key]

        if (value === undefined || value === null || value === '') {
          newErrors[key] = 'Dieses Feld ist erforderlich'
          isValid = false
        }
      }
    })

    setErrors(newErrors)
    return isValid
  }

  const handleNext = async () => {
    if (!draft) return

    // Validate current section
    if (!validateCurrentSection()) {
      return
    }

    // Save before proceeding
    await handleSave()

    // Check if we're at the last section
    if (activeSection < draft.sections.length - 1) {
      setActiveSection(activeSection + 1)
    } else {
      // Go to review page
      router.push(`/applications/${draftId}/review`)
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

  const currentSection = draft.sections[activeSection]

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{draft.programName}</h1>
            <p className="text-sm text-gray-500">Antragstellung für: {draft.context.label}</p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span className="text-sm font-medium">
                {isSaving ? 'Speichern...' : 'Speichern'}
              </span>
            </button>
            <button
              onClick={handleExit}
              className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <X className="w-4 h-4" />
              <span className="text-sm font-medium">Beenden</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-6">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
              Abschnitte
            </h2>
            <nav className="space-y-1">
              {draft.sections.map((section, index) => {
                const isActive = index === activeSection
                const isCompleted = index < activeSection
                const sectionErrors = Object.keys(errors).filter(key =>
                  key.startsWith(`${section.key}.`)
                ).length

                return (
                  <button
                    key={section.key}
                    onClick={() => setActiveSection(index)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-left transition-colors ${
                      isActive
                        ? 'bg-[#004A8F] text-white'
                        : isCompleted
                        ? 'bg-green-50 text-green-900 hover:bg-green-100'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3 flex-1">
                      <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                        isActive
                          ? 'bg-white/20'
                          : isCompleted
                          ? 'bg-green-200'
                          : 'bg-gray-200'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle className="w-4 h-4 text-green-700" />
                        ) : (
                          <span className={`text-xs font-semibold ${
                            isActive ? 'text-white' : 'text-gray-600'
                          }`}>
                            {index + 1}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate ${
                          isActive ? 'text-white' : ''
                        }`}>
                          {section.title}
                        </p>
                        {sectionErrors > 0 && (
                          <p className="text-xs text-red-600 mt-0.5">
                            {sectionErrors} Fehler
                          </p>
                        )}
                      </div>
                    </div>
                    {isActive && (
                      <ChevronRight className="w-5 h-5 text-white flex-shrink-0" />
                    )}
                  </button>
                )
              })}
            </nav>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-8 py-8">
            {/* Section Header */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {currentSection.title}
              </h2>
              {currentSection.description && (
                <p className="text-gray-600">{currentSection.description}</p>
              )}
            </div>

            {/* Warnings */}
            {currentSection.warnings && currentSection.warnings.length > 0 && (
              <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start space-x-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    {currentSection.warnings.map((warning, idx) => (
                      <p key={idx} className="text-sm text-yellow-800">
                        {warning}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Form Fields */}
            <div className="space-y-6 mb-8">
              {currentSection.fields.map(field => {
                const key = `${currentSection.key}.${field.key}`
                const value = formData[key]
                const error = errors[key]

                return (
                  <FormField
                    key={field.key}
                    field={field}
                    value={value}
                    error={error}
                    onChange={(val) => handleFieldChange(currentSection.key, field.key, val)}
                  />
                )
              })}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-200">
              <button
                onClick={() => setActiveSection(Math.max(0, activeSection - 1))}
                disabled={activeSection === 0}
                className="px-6 py-2 text-gray-700 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Zurück
              </button>
              <button
                onClick={handleNext}
                className="px-8 py-3 bg-gradient-to-r from-[#004A8F] to-[#0066B3] text-white rounded-lg hover:shadow-lg transition-all font-medium"
              >
                {activeSection < draft.sections.length - 1 ? 'Weiter' : 'Zur Überprüfung'}
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
