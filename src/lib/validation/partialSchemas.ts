import { z } from 'zod'

// Lenient schemas for partial form validation during data collection
// These allow fields to be optional while still providing validation when filled

export const partialPersonalDataSchema = z.object({
  salutation: z.enum(['HERR', 'FRAU', 'DIVERS']).optional(),
  title: z.string().max(50).optional(),
  firstName: z.string().min(1).max(100).optional(),
  lastName: z.string().min(1).max(100).optional(),
  address: z.object({
    street: z.string().max(100).optional(),
    houseNumber: z.string().max(10).optional(),
    postalCode: z.string().regex(/^\d{5}$/).optional().or(z.literal('')),
    city: z.string().max(100).optional(),
    country: z.string().max(50).optional(),
    district: z.string().max(100).optional(),
  }).optional(),
  identityDocument: z.object({
    nationality: z.string().optional(),
    documentType: z.enum(['PERSONALAUSWEIS', 'REISEPASS', 'EU_ID']).optional(),
    documentNumber: z.string().max(50).optional(),
    issuingAuthority: z.string().max(100).optional(),
    issueDate: z.string().optional(),
    expiryDate: z.string().optional(),
  }).optional(),
  contact: z.object({
    email: z.string().email().optional().or(z.literal('')),
    phone: z.string().optional(),
    mobile: z.string().optional(),
  }).optional(),
}).optional()

export const partialQualificationDataSchema = z.object({
  qualificationLevel: z.enum([
    'OHNE_ABSCHLUSS', 'HAUPTSCHULE', 'REALSCHULE', 'GYMNASIUM', 
    'AUSBILDUNG', 'MEISTER', 'BACHELOR', 'MASTER', 'PROMOTION'
  ]).optional(),
  employmentStatus: z.array(z.enum([
    'ANGESTELLT', 'SELBSTSTÄNDIG', 'FREIBERUFLICH', 'ARBEITSLOS', 
    'STUDENT', 'RENTNER', 'ELTERNZEIT'
  ])).optional(),
  monthlyGrossIncome: z.number().min(0).max(999999).optional(),
  currentEmployer: z.string().max(200).optional(),
  jobTitle: z.string().max(100).optional(),
}).optional()

export const partialProjectDataSchema = z.object({
  projectName: z.string().max(200).optional(),
  registrationPeriod: z.object({
    startDate: z.string().optional(),
    endDate: z.string().optional(),
  }).optional(),
  implementationPeriod: z.object({
    startDate: z.string().optional(),
    endDate: z.string().optional(),
  }).optional(),
  motivation: z.string().max(2000).optional(),
  expectedOutcome: z.string().max(1000).optional(),
}).optional()

export const partialFinancialPlanSchema = z.object({
  expenses: z.object({
    participationFee: z.number().min(0).optional(),
    travelCosts: z.number().min(0).optional(),
    accommodationCosts: z.number().min(0).optional(),
    childcareCosts: z.number().min(0).optional(),
    otherCosts: z.number().min(0).optional(),
    total: z.number().min(0).optional(),
  }).optional(),
  financing: z.object({
    ownContribution: z.number().min(0).optional(),
    requestedGrant: z.number().min(0).optional(),
    otherFunding: z.number().min(0).optional(),
    total: z.number().min(0).optional(),
  }).optional(),
  hasOtherFunding: z.union([
    z.boolean(),
    z.string().transform(val => val === 'true')
  ]).optional(),
  otherFundingDetails: z.string().max(500).optional(),
}).optional()

// Partial application schema for data collection form
export const partialApplicationDataSchema = z.object({
  subsidyFraudAcknowledged: z.boolean().optional(),
  productDetailsAcknowledged: z.boolean().optional(),
  personalData: partialPersonalDataSchema,
  qualification: partialQualificationDataSchema,
  project: partialProjectDataSchema,
  financialPlan: partialFinancialPlanSchema,
  applicantDeclaration: z.boolean().optional(),
})