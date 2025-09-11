// Re-export all types for easy imports
export * from './funding'
export * from './application'
export * from './user'

// Common utility types
export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
  errors?: Record<string, string[]>
}

export interface PaginationParams {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    currentPage: number
    totalPages: number
    totalItems: number
    itemsPerPage: number
    hasNextPage: boolean
    hasPreviousPage: boolean
  }
}

// Form validation types
export interface ValidationError {
  field: string
  message: string
  code: string
}

export interface FormState<T> {
  data: T
  errors: Record<keyof T, string[]>
  touched: Record<keyof T, boolean>
  isValid: boolean
  isSubmitting: boolean
}

// Application configuration
export interface AppConfig {
  apiBaseUrl: string
  maxFileUploadSize: number
  supportedFileTypes: string[]
  sessionTimeout: number
  features: {
    enableRegistration: boolean
    enableNotifications: boolean
    enableDocumentUpload: boolean
    enableScoring: boolean
  }
}