// Application Draft Types for Antragserfassung

export type ContextType = "self" | "company" | "public_body" | "third_person"

export type EvidenceStatus = "none" | "ai_plausible" | "verified"

export type SubmissionType = "regular" | "provisional"

export type StepKey = "start" | "context" | "applicant" | "attachments" | "review" | "submit"

export interface Context {
  type: ContextType
  id?: string
  label: string
  companyData?: {
    name: string
    legalForm: string
    seat: string
  }
  thirdPersonData?: {
    fullName: string
    dateOfBirth: string
  }
}

export interface Evidence {
  companyPoA?: {
    status: EvidenceStatus
    fileId?: string
    fileName?: string
    uploadedAt?: string
  }
  thirdPersonId?: {
    status: EvidenceStatus
    fileIdFront?: string
    fileIdBack?: string
    fileNameFront?: string
    fileNameBack?: string
    uploadedAt?: string
  }
}

export interface Section {
  key: string
  title: string
  description?: string
  visible: boolean
  warnings?: string[]
  fields: FormField[]
}

export interface FormField {
  key: string
  label: string
  type: "text" | "textarea" | "number" | "date" | "select" | "checkbox" | "radio" | "file"
  required: boolean
  options?: Array<{ value: string; label: string }>
  value?: any
  error?: string
  placeholder?: string
  helpText?: string
}

export interface Draft {
  id: string
  programId: string
  programName: string
  context: Context
  evidence: Evidence
  sections: Section[]
  step: StepKey
  formData: Record<string, any>
  submission?: {
    type?: SubmissionType
    submittedAt?: string
    ref?: string
  }
  createdAt: string
  updatedAt: string
}

export interface ProgramManifest {
  programId: string
  programName: string
  allows: ContextType[]
  requiresCompanyObligations: boolean
  sectionsByContext: Record<ContextType, string[]>
  submissionPolicy: {
    strictVerifiedOnly: boolean
    provisionalAllowedFrom: EvidenceStatus
    labels: {
      provisional: string
      regular: string
    }
  }
  sectionDefinitions: Record<string, Omit<Section, 'visible'>>
}

export interface Company {
  id: string
  name: string
  legalForm: string
  seat: string
  registrationNumber?: string
}

// API Response types
export interface CreateDraftRequest {
  programId: string
}

export interface CreateDraftResponse {
  draft: Draft
}

export interface UpdateContextRequest {
  type: ContextType
  subjectId?: string
  newSubject?: {
    name?: string
    legalForm?: string
    seat?: string
    fullName?: string
    dateOfBirth?: string
  }
  evidence?: {
    companyPoAFileId?: string
    thirdPersonIdFrontFileId?: string
    thirdPersonIdBackFileId?: string
  }
}

export interface UpdateSectionsRequest {
  changes: Array<{
    sectionKey: string
    fieldKey: string
    value: any
  }>
}

export interface SubmitDraftRequest {
  confirm: string[]
  allowProvisional?: boolean
}

export interface SubmitDraftResponse {
  submission: {
    type: SubmissionType
    ref: string
    submittedAt: string
  }
}

export interface UploadFileResponse {
  fileId: string
  fileName: string
  fileSize: number
  mimeType: string
}
