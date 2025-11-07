// Variant types for dual workflow
export type RegistrationVariant = 'A' | 'B'

export interface VariantConfig {
  variant: RegistrationVariant
  name: string
  description: string
}

export const VARIANTS: Record<RegistrationVariant, VariantConfig> = {
  A: {
    variant: 'A',
    name: 'Simple Registration',
    description: 'Email & Password (requires BundID verification for full access)',
  },
  B: {
    variant: 'B',
    name: 'BundID Registration',
    description: 'Secure SSO with immediate verification',
  },
}

// Telemetry event types
export type TelemetryEvent =
  | 'variant_selected'
  | 'entry_path_viewed'
  | 'registration_started'
  | 'registration_completed'
  | 'verification_started'
  | 'verification_completed'
  | 'verification_aborted'
  | 'submission_blocked'
  | 'submission_enabled'
  | 'anonymous_started'

export interface TelemetryData {
  event: TelemetryEvent
  variant?: RegistrationVariant
  timestamp: string
  metadata?: Record<string, any>
}
