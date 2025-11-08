import { ProgramManifest, Draft, Company, Section } from '@/types/application-draft'

// Mock Companies
export const MOCK_COMPANIES: Company[] = [
  {
    id: 'comp_001',
    name: 'Tech Innovation GmbH',
    legalForm: 'GmbH',
    seat: 'Berlin',
    registrationNumber: 'HRB 12345'
  },
  {
    id: 'comp_002',
    name: 'Green Energy Solutions AG',
    legalForm: 'AG',
    seat: 'Hamburg',
    registrationNumber: 'HRB 67890'
  },
  {
    id: 'comp_003',
    name: 'Digital Services UG',
    legalForm: 'UG (haftungsbeschränkt)',
    seat: 'München',
    registrationNumber: 'HRB 11111'
  }
]

// Program Manifests
export const PROGRAM_MANIFESTS: Record<string, ProgramManifest> = {
  'prog_kmu_2026': {
    programId: 'prog_kmu_2026',
    programName: 'KMU-Innovationsförderung 2026',
    allows: ['self', 'company', 'public_body', 'third_person'],
    requiresCompanyObligations: true,
    sectionsByContext: {
      'self': ['applicant_basic', 'household', 'attachments'],
      'company': ['applicant_basic', 'kmu_declaration', 'financials', 'attachments'],
      'public_body': ['applicant_basic', 'attachments'],
      'third_person': ['applicant_basic', 'attachments']
    },
    submissionPolicy: {
      strictVerifiedOnly: false,
      provisionalAllowedFrom: 'none',
      labels: {
        provisional: 'Vorläufig einreichen',
        regular: 'Verbindlich einreichen'
      }
    },
    sectionDefinitions: {
      'applicant_basic': {
        key: 'applicant_basic',
        title: 'Grunddaten Antragsteller',
        description: 'Ihre persönlichen Angaben',
        fields: [
          {
            key: 'firstName',
            label: 'Vorname',
            type: 'text',
            required: true,
            placeholder: 'Max'
          },
          {
            key: 'lastName',
            label: 'Nachname',
            type: 'text',
            required: true,
            placeholder: 'Mustermann'
          },
          {
            key: 'email',
            label: 'E-Mail',
            type: 'text',
            required: true,
            placeholder: 'max.mustermann@example.com'
          },
          {
            key: 'phone',
            label: 'Telefon',
            type: 'text',
            required: false,
            placeholder: '+49 30 12345678'
          },
          {
            key: 'address',
            label: 'Adresse',
            type: 'textarea',
            required: true,
            placeholder: 'Straße, Hausnummer\nPLZ Ort'
          }
        ]
      },
      'household': {
        key: 'household',
        title: 'Haushaltsdaten',
        description: 'Angaben zu Ihrem Haushalt',
        fields: [
          {
            key: 'householdSize',
            label: 'Anzahl Personen im Haushalt',
            type: 'number',
            required: true,
            placeholder: '1'
          },
          {
            key: 'monthlyIncome',
            label: 'Monatliches Bruttoeinkommen (€)',
            type: 'number',
            required: true,
            placeholder: '3000'
          }
        ]
      },
      'kmu_declaration': {
        key: 'kmu_declaration',
        title: 'KMU-Erklärung',
        description: 'Erklärung zum KMU-Status',
        warnings: [],
        fields: [
          {
            key: 'isKMU',
            label: 'Unternehmen erfüllt KMU-Kriterien',
            type: 'checkbox',
            required: true
          },
          {
            key: 'employees',
            label: 'Anzahl Mitarbeiter',
            type: 'number',
            required: true,
            placeholder: '50'
          },
          {
            key: 'annualRevenue',
            label: 'Jahresumsatz (€)',
            type: 'number',
            required: true,
            placeholder: '1000000'
          }
        ]
      },
      'financials': {
        key: 'financials',
        title: 'Finanzplanung',
        description: 'Finanzdaten des Projekts',
        warnings: [],
        fields: [
          {
            key: 'projectCosts',
            label: 'Gesamtkosten des Projekts (€)',
            type: 'number',
            required: true,
            placeholder: '50000'
          },
          {
            key: 'ownContribution',
            label: 'Eigenmittel (€)',
            type: 'number',
            required: true,
            placeholder: '10000'
          },
          {
            key: 'requestedGrant',
            label: 'Beantragte Förderung (€)',
            type: 'number',
            required: true,
            placeholder: '40000'
          }
        ]
      },
      'attachments': {
        key: 'attachments',
        title: 'Anlagen',
        description: 'Erforderliche Dokumente',
        fields: [
          {
            key: 'projectDescription',
            label: 'Projektbeschreibung',
            type: 'file',
            required: true,
            helpText: 'PDF, maximal 10 MB'
          },
          {
            key: 'costEstimate',
            label: 'Kostenvoranschlag',
            type: 'file',
            required: true,
            helpText: 'PDF oder Excel, maximal 5 MB'
          }
        ]
      }
    }
  },
  'prog_weiterbildung_self': {
    programId: 'prog_weiterbildung_self',
    programName: 'Weiterbildungsförderung Privatpersonen',
    allows: ['self'],
    requiresCompanyObligations: false,
    sectionsByContext: {
      'self': ['applicant_basic', 'household', 'attachments'],
      'company': [],
      'public_body': [],
      'third_person': []
    },
    submissionPolicy: {
      strictVerifiedOnly: false,
      provisionalAllowedFrom: 'none',
      labels: {
        provisional: 'Vorläufig einreichen',
        regular: 'Einreichen'
      }
    },
    sectionDefinitions: {
      'applicant_basic': {
        key: 'applicant_basic',
        title: 'Grunddaten',
        description: 'Ihre persönlichen Angaben',
        fields: [
          {
            key: 'firstName',
            label: 'Vorname',
            type: 'text',
            required: true
          },
          {
            key: 'lastName',
            label: 'Nachname',
            type: 'text',
            required: true
          },
          {
            key: 'email',
            label: 'E-Mail',
            type: 'text',
            required: true
          }
        ]
      },
      'household': {
        key: 'household',
        title: 'Haushaltsdaten',
        fields: [
          {
            key: 'monthlyIncome',
            label: 'Monatliches Bruttoeinkommen (€)',
            type: 'number',
            required: true
          }
        ]
      },
      'attachments': {
        key: 'attachments',
        title: 'Anlagen',
        fields: [
          {
            key: 'certificate',
            label: 'Kursbescheinigung',
            type: 'file',
            required: true
          }
        ]
      }
    }
  }
}

// Get program manifest by ID
export function getProgramManifest(programId: string): ProgramManifest | undefined {
  return PROGRAM_MANIFESTS[programId]
}

// Build sections from manifest and context
export function buildSections(manifest: ProgramManifest, contextType: string, evidenceStatus: {
  companyPoA?: string
  thirdPersonId?: string
}): Section[] {
  const sectionKeys = manifest.sectionsByContext[contextType as keyof typeof manifest.sectionsByContext] || []

  return sectionKeys.map(key => {
    const definition = manifest.sectionDefinitions[key]
    if (!definition) return null

    const section: Section = {
      ...definition,
      visible: true,
      warnings: definition.warnings || []
    }

    // Add warnings based on evidence status
    if (contextType === 'company' && (key === 'kmu_declaration' || key === 'financials')) {
      if (evidenceStatus.companyPoA === 'none') {
        section.warnings.push('Für diesen Abschnitt wird üblicherweise eine Vollmacht benötigt.')
      }
    }

    if (contextType === 'third_person' && key === 'applicant_basic') {
      if (evidenceStatus.thirdPersonId === 'none') {
        section.warnings.push('Für die Antragstellung für eine andere Person wird üblicherweise ein Ausweisdokument benötigt.')
      }
    }

    return section
  }).filter(Boolean) as Section[]
}
