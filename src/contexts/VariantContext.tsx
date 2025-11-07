'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { RegistrationVariant, TelemetryEvent, TelemetryData } from '@/types/variant'

interface VariantState {
  variant: RegistrationVariant
  telemetry: TelemetryData[]
}

interface VariantContextType {
  state: VariantState
  setVariant: (variant: RegistrationVariant) => void
  trackEvent: (event: TelemetryEvent, metadata?: Record<string, any>) => void
  getTelemetry: () => TelemetryData[]
}

const VariantContext = createContext<VariantContextType | null>(null)

export function VariantProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<VariantState>({
    variant: 'A', // Default to Option A
    telemetry: [],
  })

  // Load variant from URL param or localStorage on mount
  useEffect(() => {
    if (typeof window === 'undefined') return

    const urlParams = new URLSearchParams(window.location.search)
    const urlVariant = urlParams.get('variant')

    if (urlVariant === 'A' || urlVariant === 'B') {
      setState(prev => ({ ...prev, variant: urlVariant }))
      localStorage.setItem('registrationVariant', urlVariant)
    } else {
      const savedVariant = localStorage.getItem('registrationVariant')
      if (savedVariant === 'A' || savedVariant === 'B') {
        setState(prev => ({ ...prev, variant: savedVariant }))
      }
    }
  }, [])

  const setVariant = (variant: RegistrationVariant) => {
    setState(prev => ({ ...prev, variant }))
    localStorage.setItem('registrationVariant', variant)

    // Track variant selection
    trackEvent('variant_selected', { variant })

    // Update URL if possible
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      url.searchParams.set('variant', variant)
      window.history.replaceState({}, '', url.toString())
    }
  }

  const trackEvent = (event: TelemetryEvent, metadata?: Record<string, any>) => {
    const telemetryData: TelemetryData = {
      event,
      variant: state.variant,
      timestamp: new Date().toISOString(),
      metadata,
    }

    setState(prev => ({
      ...prev,
      telemetry: [...prev.telemetry, telemetryData],
    }))

    // In production, send to analytics service
    console.log('[Telemetry]', telemetryData)
  }

  const getTelemetry = () => state.telemetry

  return (
    <VariantContext.Provider value={{ state, setVariant, trackEvent, getTelemetry }}>
      {children}
    </VariantContext.Provider>
  )
}

export function useVariant() {
  const context = useContext(VariantContext)
  if (!context) {
    throw new Error('useVariant must be used within a VariantProvider')
  }
  return context
}
