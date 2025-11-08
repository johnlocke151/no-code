// Mock company data that would come from ELSTER API
// Based on MUK/ELSTER (NEZO "Datenkranz") attributes
export interface CompanyData {
  name: string
  legalForm: string
  taxId: string
  vatId?: string
  address: {
    street: string
    postalCode: string
    city: string
    country: string
  }
  registrationCourt?: string
  registrationNumber?: string
  representative?: {
    name: string
    // Note: Position is NOT provided by MUK API
  }
  contact: {
    email: string
    // Note: Phone is NOT provided by MUK API
  }
}

// Simulate API call with delay
export async function fetchCompanyData(certificateFile: File, password: string): Promise<CompanyData> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000))

  // Mock company data - reflects actual MUK/ELSTER API capabilities
  return {
    name: "Mustermann GmbH",
    legalForm: "GmbH",
    taxId: "123/456/78901",
    vatId: "DE123456789",
    address: {
      street: "Musterstraße 123",
      postalCode: "10115",
      city: "Berlin",
      country: "Deutschland"
    },
    registrationCourt: "Amtsgericht Berlin-Charlottenburg",
    registrationNumber: "HRB 12345 B",
    representative: {
      name: "Max Mustermann"
      // Position not available from MUK API
    },
    contact: {
      email: "info@mustermann-gmbh.de"
      // Phone number not available from MUK API
    }
  }
}
