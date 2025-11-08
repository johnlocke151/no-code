import {
  Draft,
  CreateDraftRequest,
  CreateDraftResponse,
  UpdateContextRequest,
  UpdateSectionsRequest,
  SubmitDraftRequest,
  SubmitDraftResponse,
  UploadFileResponse,
  EvidenceStatus
} from '@/types/application-draft'
import { getProgramManifest, buildSections } from '@/lib/mockApplicationData'

const DRAFTS_STORAGE_KEY = 'application_drafts'
const UPLOADS_STORAGE_KEY = 'application_uploads'

// Helper to generate IDs
const generateId = (prefix: string) => `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

// Helper to get all drafts from storage
function getAllDrafts(): Draft[] {
  if (typeof window === 'undefined') return []
  const stored = localStorage.getItem(DRAFTS_STORAGE_KEY)
  return stored ? JSON.parse(stored) : []
}

// Helper to save drafts to storage
function saveDrafts(drafts: Draft[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(drafts))
}

// Helper to get uploads from storage
function getAllUploads(): Record<string, UploadFileResponse> {
  if (typeof window === 'undefined') return {}
  const stored = localStorage.getItem(UPLOADS_STORAGE_KEY)
  return stored ? JSON.parse(stored) : {}
}

// Helper to save uploads to storage
function saveUploads(uploads: Record<string, UploadFileResponse>) {
  if (typeof window === 'undefined') return
  localStorage.setItem(UPLOADS_STORAGE_KEY, JSON.stringify(uploads))
}

// Create a new draft
export async function createDraft(request: CreateDraftRequest): Promise<CreateDraftResponse> {
  await new Promise(resolve => setTimeout(resolve, 300)) // Simulate network delay

  const manifest = getProgramManifest(request.programId)
  if (!manifest) {
    throw new Error(`Program ${request.programId} not found`)
  }

  const defaultContext = manifest.allows.length === 1 ? manifest.allows[0] : 'self'

  const draft: Draft = {
    id: generateId('draft'),
    programId: request.programId,
    programName: manifest.programName,
    context: {
      type: defaultContext,
      label: defaultContext === 'self' ? 'Ich selbst' : 'Nicht festgelegt'
    },
    evidence: {},
    sections: [],
    step: 'start',
    formData: {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }

  const drafts = getAllDrafts()
  drafts.push(draft)
  saveDrafts(drafts)

  return { draft }
}

// Get draft by ID
export async function getDraft(draftId: string): Promise<Draft | null> {
  await new Promise(resolve => setTimeout(resolve, 100))

  const drafts = getAllDrafts()
  return drafts.find(d => d.id === draftId) || null
}

// Update context
export async function updateContext(
  draftId: string,
  request: UpdateContextRequest
): Promise<Draft> {
  await new Promise(resolve => setTimeout(resolve, 200))

  const drafts = getAllDrafts()
  const draftIndex = drafts.findIndex(d => d.id === draftId)

  if (draftIndex === -1) {
    throw new Error(`Draft ${draftId} not found`)
  }

  const draft = drafts[draftIndex]
  const manifest = getProgramManifest(draft.programId)

  if (!manifest) {
    throw new Error(`Program ${draft.programId} not found`)
  }

  // Update context
  draft.context = {
    type: request.type,
    id: request.subjectId,
    label: getContextLabel(request.type, request.newSubject),
    companyData: request.newSubject && request.type === 'company' ? {
      name: request.newSubject.name || '',
      legalForm: request.newSubject.legalForm || '',
      seat: request.newSubject.seat || ''
    } : undefined,
    thirdPersonData: request.newSubject && request.type === 'third_person' ? {
      fullName: request.newSubject.fullName || '',
      dateOfBirth: request.newSubject.dateOfBirth || ''
    } : undefined
  }

  // Update evidence if provided
  if (request.evidence) {
    if (request.evidence.companyPoAFileId) {
      draft.evidence.companyPoA = {
        status: 'ai_plausible', // Simulate AI analysis
        fileId: request.evidence.companyPoAFileId,
        uploadedAt: new Date().toISOString()
      }
    }

    if (request.evidence.thirdPersonIdFrontFileId) {
      draft.evidence.thirdPersonId = {
        status: 'ai_plausible',
        fileIdFront: request.evidence.thirdPersonIdFrontFileId,
        fileIdBack: request.evidence.thirdPersonIdBackFileId,
        uploadedAt: new Date().toISOString()
      }
    }
  }

  // Rebuild sections based on new context
  draft.sections = buildSections(manifest, request.type, {
    companyPoA: draft.evidence.companyPoA?.status,
    thirdPersonId: draft.evidence.thirdPersonId?.status
  })

  draft.updatedAt = new Date().toISOString()

  drafts[draftIndex] = draft
  saveDrafts(drafts)

  return draft
}

// Update sections/form data
export async function updateSections(
  draftId: string,
  request: UpdateSectionsRequest
): Promise<Draft> {
  await new Promise(resolve => setTimeout(resolve, 100))

  const drafts = getAllDrafts()
  const draftIndex = drafts.findIndex(d => d.id === draftId)

  if (draftIndex === -1) {
    throw new Error(`Draft ${draftId} not found`)
  }

  const draft = drafts[draftIndex]

  // Apply changes to formData
  request.changes.forEach(change => {
    const key = `${change.sectionKey}.${change.fieldKey}`
    draft.formData[key] = change.value
  })

  draft.updatedAt = new Date().toISOString()

  drafts[draftIndex] = draft
  saveDrafts(drafts)

  return draft
}

// Upload file
export async function uploadFile(file: File): Promise<UploadFileResponse> {
  await new Promise(resolve => setTimeout(resolve, 500))

  const fileId = generateId('file')
  const uploads = getAllUploads()

  const uploadData: UploadFileResponse = {
    fileId,
    fileName: file.name,
    fileSize: file.size,
    mimeType: file.type
  }

  uploads[fileId] = uploadData
  saveUploads(uploads)

  return uploadData
}

// Submit draft
export async function submitDraft(
  draftId: string,
  request: SubmitDraftRequest
): Promise<SubmitDraftResponse> {
  await new Promise(resolve => setTimeout(resolve, 800))

  const drafts = getAllDrafts()
  const draftIndex = drafts.findIndex(d => d.id === draftId)

  if (draftIndex === -1) {
    throw new Error(`Draft ${draftId} not found`)
  }

  const draft = drafts[draftIndex]
  const manifest = getProgramManifest(draft.programId)

  if (!manifest) {
    throw new Error(`Program ${draft.programId} not found`)
  }

  // Determine submission type
  let submissionType: 'regular' | 'provisional' = 'regular'

  if (draft.context.type === 'company') {
    const poaStatus = draft.evidence.companyPoA?.status || 'none'
    if (manifest.submissionPolicy.strictVerifiedOnly && poaStatus !== 'verified') {
      throw new Error('Verified Power of Attorney required')
    }
    if (poaStatus === 'none' || poaStatus === 'ai_plausible') {
      if (request.allowProvisional) {
        submissionType = 'provisional'
      } else {
        throw new Error('Evidence not verified. Provisional submission must be explicitly allowed.')
      }
    }
  }

  if (draft.context.type === 'third_person') {
    const idStatus = draft.evidence.thirdPersonId?.status || 'none'
    if (manifest.submissionPolicy.strictVerifiedOnly && idStatus !== 'verified') {
      throw new Error('Verified ID required')
    }
    if (idStatus === 'none' || idStatus === 'ai_plausible') {
      if (request.allowProvisional) {
        submissionType = 'provisional'
      } else {
        throw new Error('Evidence not verified. Provisional submission must be explicitly allowed.')
      }
    }
  }

  const ref = `REF-${Date.now()}`
  const submittedAt = new Date().toISOString()

  draft.submission = {
    type: submissionType,
    ref,
    submittedAt
  }
  draft.step = 'submit'
  draft.updatedAt = submittedAt

  drafts[draftIndex] = draft
  saveDrafts(drafts)

  return {
    submission: {
      type: submissionType,
      ref,
      submittedAt
    }
  }
}

// Helper function to generate context label
function getContextLabel(type: string, newSubject?: any): string {
  switch (type) {
    case 'self':
      return 'Ich selbst'
    case 'company':
      return newSubject?.name || 'Unternehmen'
    case 'public_body':
      return 'Öffentliche Einrichtung'
    case 'third_person':
      return newSubject?.fullName || 'Dritte Person'
    default:
      return 'Nicht festgelegt'
  }
}

// Get uploaded file info
export async function getUploadedFile(fileId: string): Promise<UploadFileResponse | null> {
  const uploads = getAllUploads()
  return uploads[fileId] || null
}
