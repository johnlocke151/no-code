// Application wizard step types
export type ApplicationStep = 
  | 'PRE_ASSESSMENT'
  | 'DATA_COLLECTION'
  | 'SUMMARY'
  | 'DOCUMENTS'
  | 'SUBMISSION'

export type ApplicationStatus = 
  | 'DRAFT'
  | 'IN_PROGRESS'
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'APPROVED'
  | 'REJECTED'
  | 'COMPLETED'

// Personal data types
export interface PersonalData {
  salutation: 'HERR' | 'FRAU' | 'DIVERS'
  title?: string
  firstName: string
  lastName: string
  address: Address
  identityDocument: IdentityDocument
  contact: ContactData
}

export interface Address {
  street: string
  houseNumber: string
  postalCode: string
  city: string
  country: string
  district: string
}

export interface IdentityDocument {
  nationality: string
  documentType: 'PERSONALAUSWEIS' | 'REISEPASS' | 'EU_ID'
  documentNumber: string
  issuingAuthority: string
  issueDate: string
  expiryDate: string
}

export interface ContactData {
  email: string
  phone: string
  mobile?: string
}

// Qualification data
export interface QualificationData {
  qualificationLevel: QualificationLevel
  employmentStatus: EmploymentStatus[]
  monthlyGrossIncome: number
  currentEmployer?: string
  jobTitle?: string
}

export type QualificationLevel = 
  | 'OHNE_ABSCHLUSS'
  | 'HAUPTSCHULE'
  | 'REALSCHULE'
  | 'GYMNASIUM'
  | 'AUSBILDUNG'
  | 'MEISTER'
  | 'BACHELOR'
  | 'MASTER'
  | 'PROMOTION'

export type EmploymentStatus = 
  | 'ANGESTELLT'
  | 'SELBSTSTÄNDIG'
  | 'FREIBERUFLICH'
  | 'ARBEITSLOS'
  | 'STUDENT'
  | 'RENTNER'
  | 'ELTERNZEIT'

// Project data
export interface ProjectData {
  projectName: string
  registrationPeriod: DatePeriod
  implementationPeriod: DatePeriod
  motivation: string
  expectedOutcome?: string
}

export interface DatePeriod {
  startDate: string
  endDate: string
}

// Financial plan
export interface FinancialPlan {
  expenses: ProjectExpenses
  financing: ProjectFinancing
  hasOtherFunding: boolean
  otherFundingDetails?: string
}

export interface ProjectExpenses {
  participationFee: number
  travelCosts: number
  accommodationCosts: number
  childcareCosts: number
  otherCosts: number
  total: number
}

export interface ProjectFinancing {
  ownContribution: number
  requestedGrant: number
  otherFunding: number
  total: number
}

// Document upload
export interface DocumentUpload {
  id: string
  name: string
  type: string
  size: number
  uploadDate: string
  category: DocumentCategory
  isRequired: boolean
  isUploaded: boolean
  file?: File
}

export type DocumentCategory = 
  | 'IDENTITY'
  | 'INCOME_PROOF'
  | 'QUALIFICATION'
  | 'PROJECT_DETAILS'
  | 'BUSINESS_REGISTRATION'
  | 'TRADE_REGISTER'
  | 'OTHER'

// Complete application data
export interface ApplicationData {
  id: string
  fundingProgramId: string
  currentStep: ApplicationStep
  status: ApplicationStatus
  createdAt: string
  updatedAt: string
  submittedAt?: string
  submissionId?: string
  
  // Form sections
  subsidyFraudAcknowledged: boolean
  productDetailsAcknowledged: boolean
  personalData: PersonalData
  qualification: QualificationData
  project: ProjectData
  financialPlan: FinancialPlan
  applicantDeclaration: boolean
  
  // Documents
  documents: DocumentUpload[]
  
  // Scoring (admin use)
  score?: number
  reviewNotes?: string[]
  reviewerId?: string
  reviewedAt?: string
}

// Application progress
export interface ApplicationProgress {
  currentStep: ApplicationStep
  completedSteps: ApplicationStep[]
  totalSteps: number
  progressPercentage: number
  canProceed: boolean
  errors: Record<string, string[]>
}