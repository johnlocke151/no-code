// Core funding program types
export interface FundingProgram {
  id: string
  name: string
  description: string
  shortDescription: string
  provider: string
  category: FundingCategory
  type: FundingType
  targetAudience: TargetAudience[]
  industry: Industry[]
  purpose: FundingPurpose[]
  amount: {
    min: number
    max: number
    currency: string
  }
  requirements: string[]
  documents: string[]
  applicationDeadline?: string
  processingTime: string
  contactInfo: {
    name: string
    email: string
    phone: string
  }
  detailsUrl: string
  isActive: boolean
}

export type FundingCategory = 
  | 'WEITERBILDUNG'
  | 'EXISTENZGRÜNDUNG' 
  | 'DIGITALISIERUNG'
  | 'FORSCHUNG'
  | 'INNOVATION'

export type FundingType = 
  | 'ZUSCHUSS'
  | 'DARLEHEN'
  | 'BÜRGSCHAFT'
  | 'GARANTIE'

export type TargetAudience = 
  | 'PRIVATPERSON'
  | 'FREIBERUFLER'
  | 'EXISTENZGRÜNDER'
  | 'BANK'
  | 'SPARKASSE'
  | 'UNTERNEHMEN'

export type Industry = 
  | 'PRIVATPERSON'
  | 'DIENSTLEISTUNGEN'
  | 'FORSCHUNG_ENTWICKLUNG'
  | 'HERSTELLUNG'
  | 'HANDEL'
  | 'TECHNOLOGIE'
  | 'GESUNDHEIT'
  | 'BILDUNG'

export type FundingPurpose = 
  | 'AUSBILDUNG_WEITERBILDUNG'
  | 'EXISTENZGRÜNDUNG'
  | 'DIGITALISIERUNG'
  | 'FORSCHUNG_INNOVATION'
  | 'EXPANSION'
  | 'MODERNISIERUNG'

// Filter criteria for funding search
export interface FundingFilters {
  targetAudience: TargetAudience | ''
  industry: Industry | ''
  purpose: FundingPurpose | ''
  type: FundingType | ''
}

// Search result
export interface FundingSearchResult {
  programs: FundingProgram[]
  totalCount: number
  appliedFilters: FundingFilters
}