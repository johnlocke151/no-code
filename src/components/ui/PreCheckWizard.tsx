'use client'

import { useState } from 'react'
import { X, Check, ArrowRight, ArrowLeft, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { useVariant } from '@/contexts/VariantContext'

interface PreCheckQuestion {
  id: string
  question: string
  description?: string
  type: 'yes-no' | 'select' | 'amount'
  options?: string[]
}

const PRE_CHECK_QUESTIONS: PreCheckQuestion[] = [
  {
    id: 'residence',
    question: 'Haben Sie Ihren Hauptwohnsitz in der Demo Region?',
    description: 'Diese Förderung steht nur Personen mit Hauptwohnsitz in der Demo Region zur Verfügung.',
    type: 'yes-no',
  },
  {
    id: 'employment',
    question: 'Sind Sie derzeit in einem Beschäftigungsverhältnis?',
    description: 'Weiterbildungsförderungen richten sich primär an Beschäftigte.',
    type: 'yes-no',
  },
  {
    id: 'training-type',
    question: 'Welche Art der Weiterbildung planen Sie?',
    type: 'select',
    options: [
      'Berufliche Weiterbildung',
      'Umschulung',
      'Aufstiegsfortbildung',
      'Sprachkurs',
      'Digitale Kompetenzen',
    ],
  },
  {
    id: 'amount',
    question: 'Wie hoch sind die voraussichtlichen Weiterbildungskosten?',
    description: 'Geben Sie einen ungefähren Betrag an.',
    type: 'amount',
  },
  {
    id: 'timing',
    question: 'Wann soll die Weiterbildung beginnen?',
    type: 'select',
    options: [
      'In den nächsten 4 Wochen',
      'In 1-3 Monaten',
      'In 3-6 Monaten',
      'Später als 6 Monate',
    ],
  },
]

interface PreCheckWizardProps {
  programId?: string
  onClose?: () => void
  isFullScreen?: boolean
}

export function PreCheckWizard({
  programId = 'demo-weiterbildung',
  onClose: externalOnClose,
  isFullScreen = false
}: PreCheckWizardProps) {
  const { state: variantState, trackEvent } = useVariant()
  const [internalIsOpen, setInternalIsOpen] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [isEligible, setIsEligible] = useState<boolean | null>(null)

  // When used as controlled component, always show. Otherwise use internal state
  const isOpen = isFullScreen || internalIsOpen

  const currentQuestion = PRE_CHECK_QUESTIONS[currentStep]
  const progress = ((currentStep + 1) / PRE_CHECK_QUESTIONS.length) * 100

  const handleOpen = () => {
    setInternalIsOpen(true)
    trackEvent('precheck_started', { programId })
  }

  const handleClose = () => {
    if (externalOnClose) {
      externalOnClose()
    } else {
      setInternalIsOpen(false)
    }
    setCurrentStep(0)
    setAnswers({})
    setIsEligible(null)
  }

  const handleAnswer = (value: string) => {
    const newAnswers = { ...answers, [currentQuestion.id]: value }
    setAnswers(newAnswers)

    trackEvent('precheck_question_answered', {
      questionId: currentQuestion.id,
      answer: value,
    })

    // Check eligibility after first two critical questions
    if (currentQuestion.id === 'residence' && value === 'no') {
      setIsEligible(false)
      return
    }
    if (currentQuestion.id === 'employment' && value === 'no') {
      setIsEligible(false)
      return
    }

    // Move to next step or complete
    if (currentStep < PRE_CHECK_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setIsEligible(true)
      trackEvent('precheck_completed', {
        programId,
        eligible: true,
        answers: newAnswers,
      })
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      setIsEligible(null)
    }
  }

  return (
    <>
      {/* Trigger Button - only show when not used as fullScreen modal */}
      {!isFullScreen && (
        <button
          onClick={handleOpen}
          className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200"
        >
          <Check className="h-5 w-5" />
          <span>Vorab-Check starten</span>
        </button>
      )}

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-lg shadow-2xl w-[800px] h-[600px] overflow-hidden border border-gray-200 flex flex-col">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-8 py-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-[#004A8F]">Vorab-Check</h2>
                  <p className="text-sm text-gray-600">
                    Demo WEITERBILDUNG - Kredit Nr. 067
                  </p>
                </div>
                <button
                  onClick={handleClose}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Close"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Progress Bar */}
              {isEligible === null && (
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-700 font-medium">
                      Frage {currentStep + 1} von {PRE_CHECK_QUESTIONS.length}
                    </span>
                    <span className="text-sm text-gray-600">{Math.round(progress)}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#007A3D] transition-all duration-300 rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="px-8 py-8 flex-1 flex flex-col">
              {isEligible === null ? (
                // Questions
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      {currentQuestion.question}
                    </h3>
                    {currentQuestion.description && (
                      <p className="text-sm text-slate-600 mb-6">
                        {currentQuestion.description}
                      </p>
                    )}

                    {currentQuestion.type === 'yes-no' && (
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          onClick={() => handleAnswer('yes')}
                          className="flex items-center justify-center space-x-2 bg-white border-2 border-[#007A3D] text-[#007A3D] px-6 py-4 rounded font-semibold hover:bg-[#007A3D] hover:text-white transition-all duration-200"
                        >
                          <Check className="h-5 w-5" />
                          <span className="text-base">Ja</span>
                        </button>
                        <button
                          onClick={() => handleAnswer('no')}
                          className="flex items-center justify-center space-x-2 bg-white border-2 border-gray-300 text-gray-700 px-6 py-4 rounded font-semibold hover:bg-gray-100 hover:border-gray-400 transition-all duration-200"
                        >
                          <X className="h-5 w-5" />
                          <span className="text-base">Nein</span>
                        </button>
                      </div>
                    )}

                    {currentQuestion.type === 'select' && currentQuestion.options && (
                      <div className="space-y-3">
                        {currentQuestion.options.map((option) => (
                          <button
                            key={option}
                            onClick={() => handleAnswer(option)}
                            className="w-full text-left px-5 py-3.5 bg-white border-2 border-gray-300 rounded font-medium text-base text-gray-700 hover:bg-gray-50 hover:border-[#004A8F] hover:text-[#004A8F] transition-all duration-200"
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}

                    {currentQuestion.type === 'amount' && (
                      <div>
                        <div className="relative">
                          <input
                            type="number"
                            placeholder="z.B. 5000"
                            className="w-full px-5 py-4 pr-12 text-base border-2 border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#004A8F] focus:border-[#004A8F] transition-all"
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                const value = (e.target as HTMLInputElement).value
                                if (value) {
                                  handleAnswer(value)
                                }
                              }
                            }}
                          />
                          <span className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
                            €
                          </span>
                        </div>
                        <button
                          onClick={(e) => {
                            const input = e.currentTarget.previousElementSibling?.querySelector('input') as HTMLInputElement
                            if (input?.value) {
                              handleAnswer(input.value)
                            }
                          }}
                          className="w-full mt-4 bg-[#004A8F] text-white px-6 py-3 rounded font-semibold hover:bg-[#003A7F] transition-all duration-200"
                        >
                          Weiter
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Navigation */}
                  {currentStep > 0 && (
                    <button
                      onClick={handleBack}
                      className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors mt-6"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span className="text-sm font-medium">Zurück</span>
                    </button>
                  )}
                </div>
              ) : isEligible ? (
                // Success
                <div className="text-center">
                  <div className="w-20 h-20 bg-[#007A3D] rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    Sie erfüllen die Voraussetzungen
                  </h3>
                  <p className="text-base text-gray-600 mb-6 max-w-lg mx-auto">
                    Basierend auf Ihren Angaben kommen Sie voraussichtlich für die{' '}
                    <strong className="text-gray-900">Demo WEITERBILDUNG</strong> Förderung in Frage.
                  </p>
                  <div className="bg-blue-50 border border-blue-200 rounded p-4 mb-6 max-w-lg mx-auto">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-gray-700 text-left">
                        Die endgültige Entscheidung über Ihren Antrag erfolgt nach vollständiger Prüfung
                        aller Unterlagen durch die Demo Investitionsbank.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Link
                      href={`/portal/entry?programId=${programId}&variant=${variantState.variant}`}
                      onClick={() => {
                        trackEvent('precheck_apply_clicked', {
                          programId,
                          variant: variantState.variant,
                        })
                      }}
                      className="block w-full bg-[#007A3D] text-white px-8 py-4 rounded font-bold hover:bg-[#006030] transition-all duration-200"
                    >
                      <div className="flex items-center justify-center space-x-2">
                        <span>Zum Antrag</span>
                        <ArrowRight className="h-5 w-5" />
                      </div>
                    </Link>
                    <button
                      onClick={handleClose}
                      className="block w-full text-gray-600 hover:text-gray-900 transition-colors py-3"
                    >
                      Später beantragen
                    </button>
                  </div>
                </div>
              ) : (
                // Not Eligible
                <div className="text-center">
                  <div className="w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <AlertCircle className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    Förderung nicht möglich
                  </h3>
                  <p className="text-base text-gray-600 mb-6 max-w-lg mx-auto">
                    Basierend auf Ihren Angaben erfüllen Sie leider nicht die Voraussetzungen für
                    die <strong className="text-gray-900">Demo WEITERBILDUNG</strong> Förderung.
                  </p>
                  <div className="bg-amber-50 border border-amber-200 rounded p-4 mb-6 max-w-lg mx-auto">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-gray-700 text-left space-y-2">
                        <p className="font-semibold">Gründe:</p>
                        <ul className="list-disc list-inside space-y-1">
                          {answers.residence === 'no' && (
                            <li>Kein Hauptwohnsitz in der Demo Region</li>
                          )}
                          {answers.employment === 'no' && (
                            <li>Kein aktuelles Beschäftigungsverhältnis</li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Link
                      href="/fordersuche"
                      className="block w-full bg-[#004A8F] text-white px-8 py-4 rounded font-bold hover:bg-[#003A7F] transition-all duration-200"
                    >
                      Andere Programme ansehen
                    </Link>
                    <button
                      onClick={handleClose}
                      className="block w-full text-gray-600 hover:text-gray-900 transition-colors py-3"
                    >
                      Schließen
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
