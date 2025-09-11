import { FundingProgram, FundingFilters } from '@/types/funding'
import { Message } from '@/types/user'

// Mock funding programs data
export const MOCK_FUNDING_PROGRAMS: FundingProgram[] = [
  {
    id: 'sachsen-anhalt-weiterbildung',
    name: 'Sachsen-Anhalt WEITERBILDUNG',
    description: 'Förderung der beruflichen Weiterbildung für Privatpersonen, Freiberufler und kleine Unternehmen zur Stärkung der beruflichen Qualifikation und Anpassung an neue Technologien.',
    shortDescription: 'Berufliche Weiterbildungsförderung für Privatpersonen und Freiberufler',
    provider: 'Investitionsbank Sachsen-Anhalt',
    category: 'WEITERBILDUNG',
    type: 'ZUSCHUSS',
    targetAudience: ['PRIVATPERSON', 'FREIBERUFLER'],
    industry: ['PRIVATPERSON', 'DIENSTLEISTUNGEN'],
    purpose: ['AUSBILDUNG_WEITERBILDUNG'],
    amount: {
      min: 500,
      max: 8000,
      currency: 'EUR'
    },
    requirements: [
      'Hauptwohnsitz in Sachsen-Anhalt',
      'Mindestalter 25 Jahre',
      'Berufstätigkeit oder Arbeitslosigkeit',
      'Weiterbildungsmaßnahme muss zertifiziert sein',
      'Eigenanteil von mindestens 10% der Gesamtkosten'
    ],
    documents: [
      'Personalausweis oder Reisepass',
      'Einkommensnachweise der letzten 3 Monate',
      'Anmeldebestätigung der Weiterbildungsmaßnahme',
      'Kostenvoranschlag',
      'Qualifikationsnachweise'
    ],
    processingTime: '4-6 Wochen',
    contactInfo: {
      name: 'Team Weiterbildungsförderung',
      email: 'weiterbildung@ib-sachsen-anhalt.de',
      phone: '0391 56789-123'
    },
    detailsUrl: '/programme/sachsen-anhalt-weiterbildung',
    isActive: true
  },
  {
    id: 'exist-gruenderstipendium',
    name: 'EXIST-Gründerstipendium',
    description: 'Unterstützung für innovative Gründungsvorhaben aus Hochschulen und Forschungseinrichtungen. Förderung der Vorbereitung einer technologieorientierten Unternehmensgründung.',
    shortDescription: 'Gründungsförderung für technologieorientierte Startups aus Hochschulen',
    provider: 'Bundesministerium für Wirtschaft und Klimaschutz',
    category: 'EXISTENZGRÜNDUNG',
    type: 'ZUSCHUSS',
    targetAudience: ['EXISTENZGRÜNDER'],
    industry: ['TECHNOLOGIE', 'FORSCHUNG_ENTWICKLUNG'],
    purpose: ['EXISTENZGRÜNDUNG', 'FORSCHUNG_INNOVATION'],
    amount: {
      min: 1000,
      max: 50000,
      currency: 'EUR'
    },
    requirements: [
      'Gründungsvorhaben basiert auf wissenschaftlichen Erkenntnissen',
      'Hauptsitz in Deutschland geplant',
      'Gründungsteam maximal 3 Personen',
      'Hochschulabschluss oder Promotion',
      'Innovatives Geschäftsmodell'
    ],
    documents: [
      'Businessplan',
      'Lebenslauf aller Gründer',
      'Hochschulzeugnisse',
      'Projektbeschreibung',
      'Finanzierungsplan'
    ],
    processingTime: '8-12 Wochen',
    contactInfo: {
      name: 'EXIST-Projektträger',
      email: 'info@exist.de',
      phone: '030 67055-777'
    },
    detailsUrl: '/programme/exist-gruenderstipendium',
    isActive: true
  },
  {
    id: 'digital-jetzt',
    name: 'Digital Jetzt',
    description: 'Förderung der Digitalisierung in kleinen und mittleren Unternehmen sowie Handwerksbetrieben. Unterstützung bei Investitionen in digitale Technologien und Qualifizierung der Mitarbeiter.',
    shortDescription: 'Digitalisierungsförderung für KMU und Handwerksbetriebe',
    provider: 'Bundesministerium für Wirtschaft und Klimaschutz',
    category: 'DIGITALISIERUNG',
    type: 'ZUSCHUSS',
    targetAudience: ['UNTERNEHMEN'],
    industry: ['HANDWERK', 'DIENSTLEISTUNGEN', 'HERSTELLUNG'],
    purpose: ['DIGITALISIERUNG', 'MODERNISIERUNG'],
    amount: {
      min: 17000,
      max: 100000,
      currency: 'EUR'
    },
    requirements: [
      'KMU oder Handwerksbetrieb',
      'Sitz in Deutschland',
      'Mindestens 1 Mitarbeiter',
      'Digitalisierungskonzept erforderlich',
      'Eigenanteil mindestens 30%'
    ],
    documents: [
      'Gewerbeanmeldung',
      'Jahresabschlüsse der letzten 2 Jahre',
      'Digitalisierungskonzept',
      'Kostenvoranschläge',
      'Mitarbeiterliste'
    ],
    processingTime: '6-10 Wochen',
    contactInfo: {
      name: 'Projektträger Digital Jetzt',
      email: 'digital-jetzt@vditz.de',
      phone: '030 818777-0'
    },
    detailsUrl: '/programme/digital-jetzt',
    isActive: true
  },
  {
    id: 'zim-kooperationsprojekte',
    name: 'ZIM - Kooperationsprojekte',
    description: 'Förderung von Forschungs- und Entwicklungsprojekten mittelständischer Unternehmen im Rahmen von Kooperationen mit Forschungseinrichtungen oder anderen Unternehmen.',
    shortDescription: 'F&E-Förderung für Kooperationsprojekte im Mittelstand',
    provider: 'Bundesministerium für Wirtschaft und Klimaschutz',
    category: 'FORSCHUNG',
    type: 'ZUSCHUSS',
    targetAudience: ['UNTERNEHMEN'],
    industry: ['FORSCHUNG_ENTWICKLUNG', 'TECHNOLOGIE', 'HERSTELLUNG'],
    purpose: ['FORSCHUNG_INNOVATION'],
    amount: {
      min: 50000,
      max: 2000000,
      currency: 'EUR'
    },
    requirements: [
      'Mittelständisches Unternehmen',
      'Kooperation mit Forschungseinrichtung oder anderem Unternehmen',
      'Innovative F&E-Projekte',
      'Verwertungsperspektive vorhanden',
      'Projektlaufzeit 1-3 Jahre'
    ],
    documents: [
      'Projektbeschreibung',
      'Kooperationsvereinbarung',
      'Finanzierungsplan',
      'Unternehmensdaten',
      'Verwertungsplan'
    ],
    processingTime: '10-16 Wochen',
    contactInfo: {
      name: 'ZIM-Projektträger',
      email: 'zim@aif.de',
      phone: '030 201610-0'
    },
    detailsUrl: '/programme/zim-kooperationsprojekte',
    isActive: true
  },
  {
    id: 'kfw-gruenderkredit',
    name: 'KfW-Gründerkredit StartGeld',
    description: 'Zinsgünstiger Kredit für Existenzgründer und junge Unternehmen zur Finanzierung von Investitionen und Betriebsmitteln in der Startphase.',
    shortDescription: 'Zinsgünstiger Gründungskredit für Startups und junge Unternehmen',
    provider: 'KfW Bankengruppe',
    category: 'EXISTENZGRÜNDUNG',
    type: 'DARLEHEN',
    targetAudience: ['EXISTENZGRÜNDER', 'UNTERNEHMEN'],
    industry: ['DIENSTLEISTUNGEN', 'HANDEL', 'HERSTELLUNG'],
    purpose: ['EXISTENZGRÜNDUNG'],
    amount: {
      min: 10000,
      max: 125000,
      currency: 'EUR'
    },
    requirements: [
      'Existenzgründung oder Unternehmen bis 5 Jahre nach Gründung',
      'Fachliche und kaufmännische Qualifikation',
      'Tragfähiger Businessplan',
      'Eigenkapitalanteil mindestens 15%',
      'Haupttätigkeit in Deutschland'
    ],
    documents: [
      'Businessplan',
      'Lebenslauf',
      'Qualifikationsnachweise',
      'Finanzierungsplan',
      'Sicherheitennachweise'
    ],
    processingTime: '2-4 Wochen',
    contactInfo: {
      name: 'KfW-Beratung',
      email: 'gruender@kfw.de',
      phone: '0800 539-9001'
    },
    detailsUrl: '/programme/kfw-gruenderkredit',
    isActive: true
  },
  {
    id: 'avgs-gruendungsfoerderung',
    name: 'AVGS - Aktivierungs- und Vermittlungsgutschein',
    description: 'Förderung von Coaching und Beratung für Arbeitslose und von Arbeitslosigkeit bedrohte Personen zur Vorbereitung einer selbstständigen Tätigkeit.',
    shortDescription: 'Gründungscoaching für Arbeitslose und von Arbeitslosigkeit Bedrohte',
    provider: 'Bundesagentur für Arbeit',
    category: 'EXISTENZGRÜNDUNG',
    type: 'ZUSCHUSS',
    targetAudience: ['EXISTENZGRÜNDER'],
    industry: ['DIENSTLEISTUNGEN', 'HANDEL'],
    purpose: ['EXISTENZGRÜNDUNG'],
    amount: {
      min: 2000,
      max: 8000,
      currency: 'EUR'
    },
    requirements: [
      'Arbeitslosigkeit oder Bedrohung der Arbeitslosigkeit',
      'Tragfähige Geschäftsidee',
      'Fachliche Eignung',
      'Zertifizierter Berater/Coach',
      'Nachweis der Beratungsinhalte'
    ],
    documents: [
      'AVGS-Gutschein',
      'Geschäftsidee-Skizze',
      'Lebenslauf',
      'Qualifikationsnachweise',
      'Arbeitslosmeldung'
    ],
    processingTime: '1-2 Wochen',
    contactInfo: {
      name: 'Arbeitsagentur vor Ort',
      email: 'service@arbeitsagentur.de',
      phone: '0800 4555500'
    },
    detailsUrl: '/programme/avgs-gruendungsfoerderung',
    isActive: true
  },
  {
    id: 'go-digital',
    name: 'go-digital',
    description: 'Unterstützung für kleine und mittlere Unternehmen bei der Digitalisierung von Geschäftsprozessen, IT-Sicherheit und digitaler Markterschließung.',
    shortDescription: 'Digitalisierungshilfe für KMU in den Bereichen Prozesse, Sicherheit und Marketing',
    provider: 'Bundesministerium für Wirtschaft und Klimaschutz',
    category: 'DIGITALISIERUNG',
    type: 'ZUSCHUSS',
    targetAudience: ['UNTERNEHMEN'],
    industry: ['DIENSTLEISTUNGEN', 'HANDEL', 'HANDWERK'],
    purpose: ['DIGITALISIERUNG'],
    amount: {
      min: 1000,
      max: 16500,
      currency: 'EUR'
    },
    requirements: [
      'KMU mit weniger als 100 Mitarbeitern',
      'Jahresumsatz unter 20 Mio. Euro',
      'Sitz in Deutschland',
      'Autorisierter Berater erforderlich',
      'Eigenanteil 50%'
    ],
    documents: [
      'Gewerbeanmeldung',
      'Jahresabschluss',
      'Mitarbeiterliste',
      'Beratungsvertrag',
      'Projektbeschreibung'
    ],
    processingTime: '3-4 Wochen',
    contactInfo: {
      name: 'RKW Kompetenzzentrum',
      email: 'go-digital@rkw.de',
      phone: '06196 495-3000'
    },
    detailsUrl: '/programme/go-digital',
    isActive: true
  },
  {
    id: 'buergschaftsbank-garantie',
    name: 'Bürgschaftsbank - Ausfallbürgschaften',
    description: 'Ausfallbürgschaften für mittelständische Unternehmen zur Unterstützung bei der Finanzierung von Investitionen und Betriebsmitteln.',
    shortDescription: 'Ausfallbürgschaften für Mittelstandsfinanzierung',
    provider: 'Bürgschaftsbank Sachsen-Anhalt',
    category: 'EXISTENZGRÜNDUNG',
    type: 'BÜRGSCHAFT',
    targetAudience: ['UNTERNEHMEN', 'EXISTENZGRÜNDER'],
    industry: ['DIENSTLEISTUNGEN', 'HERSTELLUNG', 'HANDEL'],
    purpose: ['EXISTENZGRÜNDUNG', 'EXPANSION'],
    amount: {
      min: 50000,
      max: 1500000,
      currency: 'EUR'
    },
    requirements: [
      'Mittelständisches Unternehmen',
      'Sitz in Sachsen-Anhalt',
      'Tragfähiges Geschäftskonzept',
      'Ausreichende Sicherheiten nicht vorhanden',
      'Hausbank-Finanzierung erforderlich'
    ],
    documents: [
      'Businessplan',
      'Jahresabschlüsse',
      'Finanzierungsantrag',
      'Bankbestätigung',
      'Gesellschafterverträge'
    ],
    processingTime: '4-6 Wochen',
    contactInfo: {
      name: 'Bürgschaftsbank Sachsen-Anhalt',
      email: 'info@bb-lsa.de',
      phone: '0391 7355-0'
    },
    detailsUrl: '/programme/buergschaftsbank-garantie',
    isActive: true
  },
  {
    id: 'innovation-voucher',
    name: 'Innovationsgutschein Plus',
    description: 'Förderung für kleine und mittlere Unternehmen zur Durchführung von Innovationsprojekten in Zusammenarbeit mit Forschungseinrichtungen.',
    shortDescription: 'Innovationsförderung für KMU bei F&E-Kooperationen',
    provider: 'Investitionsbank Sachsen-Anhalt',
    category: 'FORSCHUNG',
    type: 'ZUSCHUSS',
    targetAudience: ['UNTERNEHMEN'],
    industry: ['TECHNOLOGIE', 'FORSCHUNG_ENTWICKLUNG', 'HERSTELLUNG'],
    purpose: ['FORSCHUNG_INNOVATION'],
    amount: {
      min: 5000,
      max: 80000,
      currency: 'EUR'
    },
    requirements: [
      'KMU mit Sitz in Sachsen-Anhalt',
      'Kooperation mit Forschungseinrichtung',
      'Innovatives Projekt',
      'Verwertungsperspektive',
      'Eigenanteil mindestens 25%'
    ],
    documents: [
      'Projektbeschreibung',
      'Kooperationsvertrag',
      'Finanzierungsplan',
      'Unternehmensdaten',
      'Verwertungskonzept'
    ],
    processingTime: '6-8 Wochen',
    contactInfo: {
      name: 'Team Innovation',
      email: 'innovation@ib-sachsen-anhalt.de',
      phone: '0391 56789-456'
    },
    detailsUrl: '/programme/innovation-voucher',
    isActive: true
  },
  {
    id: 'meister-bafoeg',
    name: 'Aufstiegs-BAföG (Meister-BAföG)',
    description: 'Förderung von Fortbildungen zu anerkannten Abschlüssen wie Meister, Fachwirt oder Techniker. Unterstützung durch Zuschüsse und zinsgünstige Darlehen.',
    shortDescription: 'Förderung beruflicher Aufstiegsfortbildungen (Meister, Fachwirt, etc.)',
    provider: 'Bundesministerium für Bildung und Forschung',
    category: 'WEITERBILDUNG',
    type: 'ZUSCHUSS',
    targetAudience: ['PRIVATPERSON', 'FREIBERUFLER'],
    industry: ['HANDWERK', 'DIENSTLEISTUNGEN'],
    purpose: ['AUSBILDUNG_WEITERBILDUNG'],
    amount: {
      min: 1000,
      max: 15000,
      currency: 'EUR'
    },
    requirements: [
      'Berufliche Vorbildung erforderlich',
      'Fortbildung zu anerkanntem Abschluss',
      'Fortbildung in Voll- oder Teilzeit',
      'Mindestens 400 Unterrichtsstunden',
      'Fortbildung noch nicht begonnen'
    ],
    documents: [
      'Berufsabschlusszeugnis',
      'Nachweis der Berufspraxis',
      'Anmeldebestätigung der Fortbildung',
      'Kostennachweis',
      'Einkommensnachweise'
    ],
    processingTime: '4-8 Wochen',
    contactInfo: {
      name: 'Amt für Ausbildungsförderung',
      email: 'info@aufstiegs-bafoeg.de',
      phone: '0800 622-3634'
    },
    detailsUrl: '/programme/meister-bafoeg',
    isActive: true
  }
]

// Funding filter logic
export function filterFundingPrograms(programs: FundingProgram[], filters: FundingFilters): FundingProgram[] {
  return programs.filter(program => {
    // Target audience filter
    if (filters.targetAudience && filters.targetAudience !== '') {
      if (!program.targetAudience.includes(filters.targetAudience)) {
        return false
      }
    }

    // Industry filter
    if (filters.industry && filters.industry !== '') {
      if (!program.industry.includes(filters.industry)) {
        return false
      }
    }

    // Purpose filter
    if (filters.purpose && filters.purpose !== '') {
      if (!program.purpose.includes(filters.purpose)) {
        return false
      }
    }

    // Type filter
    if (filters.type && filters.type !== '') {
      if (program.type !== filters.type) {
        return false
      }
    }

    return program.isActive
  })
}

// Special logic for Sachsen-Anhalt WEITERBILDUNG
export function checkSachsenAnhaltWeiterbildung(filters: FundingFilters): boolean {
  return (
    (filters.targetAudience === 'PRIVATPERSON' || filters.targetAudience === 'FREIBERUFLER') &&
    (filters.industry === 'PRIVATPERSON' || filters.industry === 'DIENSTLEISTUNGEN') &&
    filters.purpose === 'AUSBILDUNG_WEITERBILDUNG' &&
    filters.type === 'ZUSCHUSS'
  )
}

// Mock messages for users
export function generateMockMessages(userId: string): Message[] {
  return [
    {
      id: `msg_${Date.now()}_1`,
      subject: 'Willkommen im Förderportal',
      content: 'Herzlich willkommen im Förderportal der Investitionsbank Sachsen-Anhalt! Hier finden Sie alle Informationen zu Ihren Anträgen und können neue Förderungen beantragen.',
      sender: 'Investitionsbank Sachsen-Anhalt',
      recipient: userId,
      sentAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      isRead: false,
      type: 'SYSTEM_MESSAGE',
    },
    {
      id: `msg_${Date.now()}_2`,
      subject: 'Neue Förderprogramme verfügbar',
      content: 'Informieren Sie sich über unsere aktuellen Förderprogramme für Weiterbildung, Existenzgründung und Digitalisierung. Nutzen Sie unseren Förderfinder für eine passende Auswahl.',
      sender: 'Förderberatung',
      recipient: userId,
      sentAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
      isRead: true,
      readAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      type: 'GENERAL_INFO',
    },
    {
      id: `msg_${Date.now()}_3`,
      subject: 'Tipps für erfolgreiche Anträge',
      content: 'Beachten Sie bei der Antragstellung: Vollständige Unterlagen, realistische Finanzplanung und aussagekräftige Projektbeschreibung erhöhen Ihre Erfolgschancen erheblich.',
      sender: 'Antragsberatung',
      recipient: userId,
      sentAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
      isRead: true,
      readAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      type: 'GENERAL_INFO',
    }
  ]
}

// Export utility functions
export const mockDataUtils = {
  filterFundingPrograms,
  checkSachsenAnhaltWeiterbildung,
  generateMockMessages,
}

export default {
  programs: MOCK_FUNDING_PROGRAMS,
  utils: mockDataUtils,
}