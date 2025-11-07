// User verification states
export type VerificationStatus = 'anonymous' | 'unverified' | 'verified'
export type RegistrationType = 'anonymous' | 'simple' | 'bundid'

// User and authentication types
export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  isRegistered: boolean
  registrationDate?: string
  lastLogin?: string
  profile: UserProfile
  verificationStatus: VerificationStatus
  registrationType: RegistrationType
  bundIdVerified?: boolean
  bundIdVerifiedAt?: string
}

export interface UserProfile {
  salutation: 'HERR' | 'FRAU' | 'DIVERS'
  title?: string
  phone?: string
  address?: {
    street: string
    postalCode: string
    city: string
    country: string
  }
  preferences: UserPreferences
}

export interface UserPreferences {
  language: 'de' | 'en'
  notifications: {
    email: boolean
    sms: boolean
    push: boolean
  }
  newsletter: boolean
}

// Authentication state
export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isAnonymous: boolean // Nutzer ist im anonymen Modus
  isLoading: boolean
  error: string | null
}

// Messages and notifications
export interface Message {
  id: string
  subject: string
  content: string
  sender: string
  recipient: string
  sentAt: string
  readAt?: string
  isRead: boolean
  type: MessageType
  attachments?: MessageAttachment[]
}

export type MessageType = 
  | 'APPLICATION_UPDATE'
  | 'DOCUMENT_REQUEST'
  | 'APPROVAL_NOTIFICATION'
  | 'REJECTION_NOTIFICATION'
  | 'GENERAL_INFO'
  | 'SYSTEM_MESSAGE'

export interface MessageAttachment {
  id: string
  name: string
  url: string
  type: string
  size: number
}

// Admin/Reviewer types
export interface Reviewer {
  id: string
  firstName: string
  lastName: string
  email: string
  role: ReviewerRole
  department: string
  isActive: boolean
}

export type ReviewerRole = 
  | 'FIRST_REVIEWER'
  | 'SECOND_REVIEWER'
  | 'ADMIN'
  | 'MANAGER'

export interface ApplicationReview {
  id: string
  applicationId: string
  reviewerId: string
  reviewerRole: ReviewerRole
  score: number
  maxScore: number
  criteria: ReviewCriteria[]
  notes: string
  recommendation: ReviewRecommendation
  createdAt: string
  submittedAt?: string
}

export interface ReviewCriteria {
  name: string
  description: string
  score: number
  maxScore: number
  weight: number
  notes?: string
}

export type ReviewRecommendation =
  | 'APPROVE'
  | 'REJECT'
  | 'REQUEST_ADDITIONAL_DOCS'
  | 'NEEDS_SECOND_REVIEW'

// User permissions based on verification status
export interface UserPermissions {
  canViewForm: boolean
  canFillForm: boolean
  canSaveDrafts: boolean
  canUploadDocuments: boolean
  canSubmitApplication: boolean
}

// Helper function to get permissions based on verification status
export function getUserPermissions(status: VerificationStatus): UserPermissions {
  switch (status) {
    case 'anonymous':
      return {
        canViewForm: true,
        canFillForm: true,
        canSaveDrafts: false,
        canUploadDocuments: false,
        canSubmitApplication: false,
      }
    case 'unverified':
      return {
        canViewForm: true,
        canFillForm: true,
        canSaveDrafts: true,
        canUploadDocuments: false,
        canSubmitApplication: false,
      }
    case 'verified':
      return {
        canViewForm: true,
        canFillForm: true,
        canSaveDrafts: true,
        canUploadDocuments: true,
        canSubmitApplication: true,
      }
  }
}