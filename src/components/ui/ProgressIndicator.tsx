import React from 'react'
import { CheckCircle, Circle } from 'lucide-react'

interface Step {
  title: string
  description: string
  completed: boolean
  current: boolean
}

interface ProgressIndicatorProps {
  steps: Step[]
  className?: string
}

export function ProgressIndicator({ steps, className = '' }: ProgressIndicatorProps) {
  return (
    <div className={`bg-white rounded-lg shadow-sm border p-6 ${className}`}>
      <h3 className="font-semibold text-gray-900 mb-4">Fortschritt</h3>
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="flex-shrink-0 mt-1">
              {step.completed ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : step.current ? (
                <div className="w-5 h-5 rounded-full border-2 border-blue-600 bg-blue-600 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                </div>
              ) : (
                <Circle className="h-5 w-5 text-gray-400" />
              )}
            </div>
            <div className="flex-1">
              <h4 className={`text-sm font-medium ${
                step.current ? 'text-blue-600' : 
                step.completed ? 'text-green-600' : 
                'text-gray-500'
              }`}>
                {step.title}
              </h4>
              <p className="text-xs text-gray-500 mt-1">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

interface StepNavigationProps {
  currentStep: number
  totalSteps: number
  onPrevious?: () => void
  onNext?: () => void
  canGoPrevious?: boolean
  canGoNext?: boolean
  isLoading?: boolean
  nextButtonText?: string
  previousButtonText?: string
}

export function StepNavigation({
  currentStep,
  totalSteps,
  onPrevious,
  onNext,
  canGoPrevious = true,
  canGoNext = true,
  isLoading = false,
  nextButtonText = 'Weiter',
  previousButtonText = 'Zurück'
}: StepNavigationProps) {
  const progressPercentage = Math.round((currentStep / totalSteps) * 100)

  return (
    <div className="bg-white/80 backdrop-blur-lg border border-slate-200/60 rounded-2xl shadow-lg p-8 mt-12">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">{currentStep}</span>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
              Schritt {currentStep} von {totalSteps}
            </div>
            <div className="text-lg font-bold text-slate-900">
              {progressPercentage}% abgeschlossen
            </div>
          </div>
        </div>
        <div className="hidden sm:flex items-center space-x-2">
          {Array.from({ length: totalSteps }, (_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i < currentStep
                  ? 'bg-gradient-to-r from-primary to-accent shadow-sm'
                  : i === currentStep - 1
                  ? 'bg-primary/50 ring-2 ring-primary/30'
                  : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="relative mb-6">
        <div className="progress-bar h-2 bg-slate-100">
          <div
            className="progress-bar-fill bg-gradient-to-r from-primary to-accent shadow-sm transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 sm:justify-between">
        <button
          onClick={onPrevious}
          disabled={!canGoPrevious || isLoading}
          className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-slate-600 bg-slate-100 border border-slate-300 rounded-xl hover:bg-slate-200 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          {previousButtonText}
        </button>

        <button
          onClick={onNext}
          disabled={!canGoNext || isLoading}
          className="inline-flex items-center justify-center px-8 py-3 text-sm font-semibold text-white bg-gradient-to-r from-primary to-accent rounded-xl hover:shadow-lg hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200 space-x-2"
        >
          {isLoading && (
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
          )}
          <span>{nextButtonText}</span>
          {!isLoading && (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}