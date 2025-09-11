import { z } from 'zod'

// Base validation patterns
const emailSchema = z.string().email('Ungültige E-Mail-Adresse')
const phoneSchema = z.string().regex(/^[\+]?[0-9\s\-\(\)]+$/, 'Ungültige Telefonnummer')
const postalCodeSchema = z.string().regex(/^\d{5}$/, 'PLZ muss 5 Ziffern haben')
const dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Datum muss im Format YYYY-MM-DD sein')

// Address validation
export const addressSchema = z.object({
  street: z.string().min(1, 'Straße ist erforderlich').max(100, 'Straße zu lang'),
  houseNumber: z.string().min(1, 'Hausnummer ist erforderlich').max(10, 'Hausnummer zu lang'),
  postalCode: postalCodeSchema,
  city: z.string().min(1, 'Stadt ist erforderlich').max(100, 'Stadt zu lang'),
  country: z.string().min(1, 'Land ist erforderlich').max(50, 'Land zu lang'),
  district: z.string().min(1, 'Landkreis ist erforderlich').max(100, 'Landkreis zu lang'),
})

// Identity document validation
export const identityDocumentSchema = z.object({
  nationality: z.string().min(1, 'Staatsangehörigkeit ist erforderlich'),
  documentType: z.enum(['PERSONALAUSWEIS', 'REISEPASS', 'EU_ID'], {
    errorMap: () => ({ message: 'Ungültiger Dokumenttyp' })
  }),
  documentNumber: z.string().min(1, 'Dokumentnummer ist erforderlich').max(50, 'Dokumentnummer zu lang'),
  issuingAuthority: z.string().min(1, 'Ausstellende Behörde ist erforderlich').max(100, 'Behörde zu lang'),
  issueDate: dateSchema,
  expiryDate: dateSchema,
}).refine(data => {
  const issue = new Date(data.issueDate)
  const expiry = new Date(data.expiryDate)
  return expiry > issue
}, {
  message: 'Ablaufdatum muss nach Ausstellungsdatum liegen',
  path: ['expiryDate']
})

// Contact data validation
export const contactDataSchema = z.object({
  email: emailSchema,
  phone: phoneSchema,
  mobile: phoneSchema.optional(),
})

// Personal data validation
export const personalDataSchema = z.object({
  salutation: z.enum(['HERR', 'FRAU', 'DIVERS'], {
    errorMap: () => ({ message: 'Anrede ist erforderlich' })
  }),
  title: z.string().max(50, 'Titel zu lang').optional(),
  firstName: z.string().min(1, 'Vorname ist erforderlich').max(100, 'Vorname zu lang'),
  lastName: z.string().min(1, 'Nachname ist erforderlich').max(100, 'Nachname zu lang'),
  address: addressSchema,
  identityDocument: identityDocumentSchema,
  contact: contactDataSchema,
})

// Qualification validation
export const qualificationDataSchema = z.object({
  qualificationLevel: z.enum([
    'OHNE_ABSCHLUSS', 'HAUPTSCHULE', 'REALSCHULE', 'GYMNASIUM', 
    'AUSBILDUNG', 'MEISTER', 'BACHELOR', 'MASTER', 'PROMOTION'
  ], {
    errorMap: () => ({ message: 'Qualifikationsstufe ist erforderlich' })
  }),
  employmentStatus: z.array(z.enum([
    'ANGESTELLT', 'SELBSTSTÄNDIG', 'FREIBERUFLICH', 'ARBEITSLOS', 
    'STUDENT', 'RENTNER', 'ELTERNZEIT'
  ])).min(1, 'Mindestens ein Beschäftigungsstatus erforderlich'),
  monthlyGrossIncome: z.number().min(0, 'Einkommen kann nicht negativ sein').max(999999, 'Einkommen zu hoch'),
  currentEmployer: z.string().max(200, 'Arbeitgeber zu lang').optional(),
  jobTitle: z.string().max(100, 'Berufsbezeichnung zu lang').optional(),
})

// Date period validation
export const datePeriodSchema = z.object({
  startDate: dateSchema,
  endDate: dateSchema,
}).refine(data => {
  const start = new Date(data.startDate)
  const end = new Date(data.endDate)
  return end > start
}, {
  message: 'Enddatum muss nach Startdatum liegen',
  path: ['endDate']
})

// Project data validation
export const projectDataSchema = z.object({
  projectName: z.string().min(1, 'Projektname ist erforderlich').max(200, 'Projektname zu lang'),
  registrationPeriod: datePeriodSchema,
  implementationPeriod: datePeriodSchema,
  motivation: z.string().min(10, 'Motivation muss mindestens 10 Zeichen haben').max(2000, 'Motivation zu lang'),
  expectedOutcome: z.string().max(1000, 'Erwartete Ergebnisse zu lang').optional(),
}).refine(data => {
  const regEnd = new Date(data.registrationPeriod.endDate)
  const implStart = new Date(data.implementationPeriod.startDate)
  return implStart >= regEnd
}, {
  message: 'Umsetzungsbeginn muss nach Anmeldeschluss liegen',
  path: ['implementationPeriod.startDate']
})

// Financial plan validation
export const financialPlanSchema = z.object({
  expenses: z.object({
    participationFee: z.number().min(0, 'Teilnahmegebühr kann nicht negativ sein'),
    travelCosts: z.number().min(0, 'Fahrtkosten können nicht negativ sein'),
    accommodationCosts: z.number().min(0, 'Übernachtungskosten können nicht negativ sein'),
    childcareCosts: z.number().min(0, 'Kinderbetreuungskosten können nicht negativ sein'),
    otherCosts: z.number().min(0, 'Sonstige Kosten können nicht negativ sein'),
    total: z.number().min(0, 'Gesamtkosten können nicht negativ sein'),
  }),
  financing: z.object({
    ownContribution: z.number().min(0, 'Eigenmittel können nicht negativ sein'),
    requestedGrant: z.number().min(1, 'Beantragte Zuwendung muss größer als 0 sein'),
    otherFunding: z.number().min(0, 'Weitere Finanzierung kann nicht negativ sein'),
    total: z.number().min(0, 'Gesamtfinanzierung kann nicht negativ sein'),
  }),
  hasOtherFunding: z.boolean(),
  otherFundingDetails: z.string().max(500, 'Beschreibung zu lang').optional(),
}).refine(data => {
  const expensesTotal = data.expenses.participationFee + data.expenses.travelCosts + 
    data.expenses.accommodationCosts + data.expenses.childcareCosts + data.expenses.otherCosts
  return Math.abs(data.expenses.total - expensesTotal) < 0.01
}, {
  message: 'Ausgaben-Summe stimmt nicht mit Einzelposten überein',
  path: ['expenses.total']
}).refine(data => {
  const financingTotal = data.financing.ownContribution + data.financing.requestedGrant + data.financing.otherFunding
  return Math.abs(data.financing.total - financingTotal) < 0.01
}, {
  message: 'Finanzierungs-Summe stimmt nicht mit Einzelposten überein',
  path: ['financing.total']
}).refine(data => {
  return Math.abs(data.expenses.total - data.financing.total) < 0.01
}, {
  message: 'Ausgaben und Finanzierung müssen gleich sein',
  path: ['financing.total']
})

// Complete application validation
export const applicationDataSchema = z.object({
  subsidyFraudAcknowledged: z.boolean().refine(val => val === true, {
    message: 'Belehrung muss bestätigt werden'
  }),
  productDetailsAcknowledged: z.boolean().refine(val => val === true, {
    message: 'Produktdetails müssen bestätigt werden'
  }),
  personalData: personalDataSchema,
  qualification: qualificationDataSchema,
  project: projectDataSchema,
  financialPlan: financialPlanSchema,
  applicantDeclaration: z.boolean().refine(val => val === true, {
    message: 'Antragstellererklärung muss bestätigt werden'
  }),
})

// Funding filters validation
export const fundingFiltersSchema = z.object({
  targetAudience: z.enum(['PRIVATPERSON', 'FREIBERUFLER', 'EXISTENZGRÜNDER', 'BANK', 'SPARKASSE', 'UNTERNEHMEN', '']),
  industry: z.enum(['PRIVATPERSON', 'DIENSTLEISTUNGEN', 'FORSCHUNG_ENTWICKLUNG', 'HERSTELLUNG', 'HANDEL', 'TECHNOLOGIE', 'GESUNDHEIT', 'BILDUNG', '']),
  purpose: z.enum(['AUSBILDUNG_WEITERBILDUNG', 'EXISTENZGRÜNDUNG', 'DIGITALISIERUNG', 'FORSCHUNG_INNOVATION', 'EXPANSION', 'MODERNISIERUNG', '']),
  type: z.enum(['ZUSCHUSS', 'DARLEHEN', 'BÜRGSCHAFT', 'GARANTIE', '']),
})

// User registration validation
export const userRegistrationSchema = z.object({
  email: emailSchema,
  firstName: z.string().min(1, 'Vorname ist erforderlich').max(100, 'Vorname zu lang'),
  lastName: z.string().min(1, 'Nachname ist erforderlich').max(100, 'Nachname zu lang'),
  salutation: z.enum(['HERR', 'FRAU', 'DIVERS']),
  phone: phoneSchema.optional(),
  acceptTerms: z.boolean().refine(val => val === true, {
    message: 'AGB müssen akzeptiert werden'
  }),
  acceptPrivacy: z.boolean().refine(val => val === true, {
    message: 'Datenschutz muss akzeptiert werden'
  }),
})

// Export all schemas as a collection for easy access
export const validationSchemas = {
  address: addressSchema,
  identityDocument: identityDocumentSchema,
  contactData: contactDataSchema,
  personalData: personalDataSchema,
  qualificationData: qualificationDataSchema,
  datePeriod: datePeriodSchema,
  projectData: projectDataSchema,
  financialPlan: financialPlanSchema,
  applicationData: applicationDataSchema,
  fundingFilters: fundingFiltersSchema,
  userRegistration: userRegistrationSchema,
} as const