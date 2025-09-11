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
    <div className="bg-white border-t border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-500">
          Schritt {currentStep} von {totalSteps}
        </span>
        <span className="text-sm text-gray-500">
          {progressPercentage}% abgeschlossen
        </span>
      </div>
      
      <div className="progress-bar mb-4">
        <div 
          className="progress-bar-fill" 
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onPrevious}
          disabled={!canGoPrevious || isLoading}
          className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {previousButtonText}
        </button>
        
        <button
          onClick={onNext}
          disabled={!canGoNext || isLoading}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center space-x-2"
        >
          {isLoading && (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          )}
          <span>{nextButtonText}</span>
        </button>
      </div>
    </div>
  )
}