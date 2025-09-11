'use client'

import React, { createContext, useContext, useReducer, useEffect, useCallback, ReactNode } from 'react'
import { ApplicationData, ApplicationStep, ApplicationProgress } from '@/types/application'
import { FundingProgram } from '@/types/funding'

// Application state interface
interface ApplicationState {
  currentApplication: Partial<ApplicationData> | null
  selectedProgram: FundingProgram | null
  currentStep: ApplicationStep
  progress: ApplicationProgress
  isLoading: boolean
  error: string | null
  isSaving: boolean
}

// Application actions
type ApplicationAction =
  | { type: 'SET_SELECTED_PROGRAM'; payload: FundingProgram }
  | { type: 'START_APPLICATION'; payload: { programId: string } }
  | { type: 'UPDATE_APPLICATION_DATA'; payload: Partial<ApplicationData> }
  | { type: 'SET_CURRENT_STEP'; payload: ApplicationStep }
  | { type: 'NEXT_STEP' }
  | { type: 'PREVIOUS_STEP' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_SAVING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'LOAD_APPLICATION'; payload: Partial<ApplicationData> }
  | { type: 'CLEAR_APPLICATION' }
  | { type: 'SUBMIT_APPLICATION'; payload: string }
  | { type: 'COMPLETE_APPLICATION' }

// Application steps order
const APPLICATION_STEPS: ApplicationStep[] = [
  'PRE_ASSESSMENT',
  'DATA_COLLECTION',
  'SUMMARY',
  'DOCUMENTS',
  'SUBMISSION'
]

// Initial state
const initialState: ApplicationState = {
  currentApplication: null,
  selectedProgram: null,
  currentStep: 'PRE_ASSESSMENT',
  progress: {
    currentStep: 'PRE_ASSESSMENT',
    completedSteps: [],
    totalSteps: APPLICATION_STEPS.length,
    progressPercentage: 0,
    canProceed: false,
    errors: {}
  },
  isLoading: false,
  error: null,
  isSaving: false,
}

// Utility functions
function calculateProgress(currentStep: ApplicationStep, completedSteps: ApplicationStep[]): ApplicationProgress {
  const currentStepIndex = APPLICATION_STEPS.indexOf(currentStep)
  const progressPercentage = Math.round((completedSteps.length / APPLICATION_STEPS.length) * 100)
  
  return {
    currentStep,
    completedSteps,
    totalSteps: APPLICATION_STEPS.length,
    progressPercentage,
    canProceed: currentStepIndex < APPLICATION_STEPS.length - 1,
    errors: {}
  }
}

function getNextStep(currentStep: ApplicationStep): ApplicationStep {
  const currentIndex = APPLICATION_STEPS.indexOf(currentStep)
  return currentIndex < APPLICATION_STEPS.length - 1 
    ? APPLICATION_STEPS[currentIndex + 1] 
    : currentStep
}

function getPreviousStep(currentStep: ApplicationStep): ApplicationStep {
  const currentIndex = APPLICATION_STEPS.indexOf(currentStep)
  return currentIndex > 0 
    ? APPLICATION_STEPS[currentIndex - 1] 
    : currentStep
}

// Reducer
function applicationReducer(state: ApplicationState, action: ApplicationAction): ApplicationState {
  switch (action.type) {
    case 'SET_SELECTED_PROGRAM':
      return {
        ...state,
        selectedProgram: action.payload,
      }

    case 'START_APPLICATION': {
      const newApplication: Partial<ApplicationData> = {
        id: `app_${Date.now()}`,
        fundingProgramId: action.payload.programId,
        currentStep: 'PRE_ASSESSMENT',
        status: 'DRAFT',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        subsidyFraudAcknowledged: false,
        productDetailsAcknowledged: false,
        applicantDeclaration: false,
        documents: [],
      }

      return {
        ...state,
        currentApplication: newApplication,
        currentStep: 'PRE_ASSESSMENT',
        progress: calculateProgress('PRE_ASSESSMENT', []),
      }
    }

    case 'UPDATE_APPLICATION_DATA': {
      if (!state.currentApplication) return state

      const updatedApplication = {
        ...state.currentApplication,
        ...action.payload,
        updatedAt: new Date().toISOString(),
      }

      return {
        ...state,
        currentApplication: updatedApplication,
      }
    }

    case 'SET_CURRENT_STEP': {
      const newProgress = calculateProgress(action.payload, state.progress.completedSteps)
      return {
        ...state,
        currentStep: action.payload,
        progress: newProgress,
      }
    }

    case 'NEXT_STEP': {
      const nextStep = getNextStep(state.currentStep)
      const completedSteps = state.progress.completedSteps.includes(state.currentStep)
        ? state.progress.completedSteps
        : [...state.progress.completedSteps, state.currentStep]
      
      const newProgress = calculateProgress(nextStep, completedSteps)
      
      return {
        ...state,
        currentStep: nextStep,
        progress: newProgress,
      }
    }

    case 'PREVIOUS_STEP': {
      const previousStep = getPreviousStep(state.currentStep)
      const newProgress = calculateProgress(previousStep, state.progress.completedSteps)
      
      return {
        ...state,
        currentStep: previousStep,
        progress: newProgress,
      }
    }

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      }

    case 'SET_SAVING':
      return {
        ...state,
        isSaving: action.payload,
      }

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
      }

    case 'LOAD_APPLICATION':
      return {
        ...state,
        currentApplication: action.payload,
        currentStep: action.payload.currentStep || 'PRE_ASSESSMENT',
        progress: calculateProgress(
          action.payload.currentStep || 'PRE_ASSESSMENT',
          [] // Could be calculated based on application data completeness
        ),
      }

    case 'CLEAR_APPLICATION':
      return {
        ...initialState,
        selectedProgram: state.selectedProgram, // Keep selected program
      }

    case 'SUBMIT_APPLICATION': {
      if (!state.currentApplication) return state

      const submittedApplication = {
        ...state.currentApplication,
        status: 'SUBMITTED' as const,
        submissionId: action.payload,
        submittedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      return {
        ...state,
        currentApplication: submittedApplication,
      }
    }

    case 'COMPLETE_APPLICATION': {
      if (!state.currentApplication) return state

      return {
        ...state,
        currentStep: 'SUBMISSION',
        progress: calculateProgress('SUBMISSION', APPLICATION_STEPS),
      }
    }

    default:
      return state
  }
}

// Context
const ApplicationContext = createContext<{
  state: ApplicationState
  dispatch: React.Dispatch<ApplicationAction>
} | null>(null)

// Provider component
interface ApplicationProviderProps {
  children: ReactNode
}

export function ApplicationProvider({ children }: ApplicationProviderProps) {
  const [state, dispatch] = useReducer(applicationReducer, initialState)

  // Auto-save functionality - only save when application ID and updatedAt change
  useEffect(() => {
    if (state.currentApplication && state.currentApplication.id && state.currentApplication.updatedAt) {
      const timer = setTimeout(() => {
        // Save to localStorage
        localStorage.setItem(
          `application_${state.currentApplication?.id}`,
          JSON.stringify(state.currentApplication)
        )
        
        // Also save current state
        localStorage.setItem('currentApplicationId', state.currentApplication.id)
      }, 1000) // Debounce saves

      return () => clearTimeout(timer)
    }
  }, [state.currentApplication?.id, state.currentApplication?.updatedAt])

  // Load application on mount
  useEffect(() => {
    const currentApplicationId = localStorage.getItem('currentApplicationId')
    if (currentApplicationId) {
      const savedApplication = localStorage.getItem(`application_${currentApplicationId}`)
      if (savedApplication) {
        try {
          const parsedApplication = JSON.parse(savedApplication)
          dispatch({ type: 'LOAD_APPLICATION', payload: parsedApplication })
        } catch (error) {
          console.error('Error loading saved application:', error)
        }
      }
    }
  }, [])

  return (
    <ApplicationContext.Provider value={{ state, dispatch }}>
      {children}
    </ApplicationContext.Provider>
  )
}

// Custom hook to use the application context
export function useApplication() {
  const context = useContext(ApplicationContext)
  if (!context) {
    throw new Error('useApplication must be used within an ApplicationProvider')
  }
  return context
}

// Custom hooks for specific actions
export function useApplicationActions() {
  const { dispatch } = useApplication()

  const setSelectedProgram = useCallback((program: FundingProgram) => 
    dispatch({ type: 'SET_SELECTED_PROGRAM', payload: program }), [dispatch])
  
  const startApplication = useCallback((programId: string) => 
    dispatch({ type: 'START_APPLICATION', payload: { programId } }), [dispatch])
  
  const updateApplicationData = useCallback((data: Partial<ApplicationData>) => 
    dispatch({ type: 'UPDATE_APPLICATION_DATA', payload: data }), [dispatch])
  
  const setCurrentStep = useCallback((step: ApplicationStep) => 
    dispatch({ type: 'SET_CURRENT_STEP', payload: step }), [dispatch])
  
  const nextStep = useCallback(() => dispatch({ type: 'NEXT_STEP' }), [dispatch])
  
  const previousStep = useCallback(() => dispatch({ type: 'PREVIOUS_STEP' }), [dispatch])
  
  const setLoading = useCallback((loading: boolean) => 
    dispatch({ type: 'SET_LOADING', payload: loading }), [dispatch])
  
  const setSaving = useCallback((saving: boolean) => 
    dispatch({ type: 'SET_SAVING', payload: saving }), [dispatch])
  
  const setError = useCallback((error: string | null) => 
    dispatch({ type: 'SET_ERROR', payload: error }), [dispatch])
  
  const clearApplication = useCallback(() => dispatch({ type: 'CLEAR_APPLICATION' }), [dispatch])
  
  const submitApplication = useCallback((submissionId: string) => 
    dispatch({ type: 'SUBMIT_APPLICATION', payload: submissionId }), [dispatch])
  
  const completeApplication = useCallback(() => dispatch({ type: 'COMPLETE_APPLICATION' }), [dispatch])

  return {
    setSelectedProgram,
    startApplication,
    updateApplicationData,
    setCurrentStep,
    nextStep,
    previousStep,
    setLoading,
    setSaving,
    setError,
    clearApplication,
    submitApplication,
    completeApplication,
  }
}