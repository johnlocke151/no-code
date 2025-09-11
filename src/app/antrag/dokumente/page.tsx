'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, AlertCircle, CheckCircle, FileText, Info } from 'lucide-react'
import { useApplication, useApplicationActions } from '@/contexts/ApplicationContext'
import { useAuth } from '@/contexts/AuthContext'
import { FileUpload, DocumentChecklist, UploadedFile } from '@/components/ui/FileUpload'
import { StepNavigation } from '@/components/ui/ProgressIndicator'

export default function DocumentsPage() {
  const router = useRouter()
  const { state } = useApplication()
  const { state: authState } = useAuth()
  const { nextStep, previousStep, updateApplicationData } = useApplicationActions()
  
  const [isLoading, setIsLoading] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])

  useEffect(() => {
    // Load existing uploaded files from application state
    if (state.currentApplication?.documents) {
      const files: UploadedFile[] = state.currentApplication.documents.map(doc => ({
        id: doc.id,
        name: doc.name,
        size: doc.size,
        type: doc.type,
        uploadDate: doc.uploadDate,
        category: doc.category,
      }))
      setUploadedFiles(files)
    }
  }, [state.currentApplication?.documents])

  const handlePrevious = () => {
    previousStep()
    router.push('/antrag/zusammenfassung')
  }

  const handleNext = async () => {
    setIsLoading(true)
    try {
      // Update application with uploaded documents
      const documentUploads = uploadedFiles.map(file => ({
        id: file.id,
        name: file.name,
        type: file.type,
        size: file.size,
        uploadDate: file.uploadDate,
        category: file.category,
        isRequired: requiredDocuments.some(doc => doc.category === file.category && doc.required),
        isUploaded: true,
      }))

      updateApplicationData({
        documents: documentUploads,
      })

      nextStep()
      router.push('/antrag/einreichen')
    } catch (error) {
      console.error('Error proceeding to submission:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileUpload = (files: File[], category: string) => {
    const newFiles: UploadedFile[] = files.map(file => ({
      id: `file_${Date.now()}_${Math.random()}`,
      name: file.name,
      size: file.size,
      type: file.type,
      uploadDate: new Date().toISOString(),
      category,
      file,
    }))

    setUploadedFiles(prev => [...prev, ...newFiles])
  }

  const handleFileRemove = (fileId: string) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId))
  }

  if (!state.selectedProgram || !state.currentApplication) {
    router.push('/fordersuche')
    return null
  }

  // Define required documents based on the funding program
  const requiredDocuments = [
    {
      name: 'Personalausweis oder Reisepass',
      required: true,
      category: 'IDENTITY',
      description: 'Kopie des gültigen Ausweisdokuments (beide Seiten)',
      uploaded: uploadedFiles.some(f => f.category === 'IDENTITY')
    },
    {
      name: 'Einkommensnachweise der letzten 3 Monate',
      required: true,
      category: 'INCOME_PROOF',
      description: 'Gehaltsabrechnungen, Rentenbescheid oder Bescheinigung der Arbeitsagentur',
      uploaded: uploadedFiles.some(f => f.category === 'INCOME_PROOF')
    },
    {
      name: 'Anmeldebestätigung der Weiterbildungsmaßnahme',
      required: true,
      category: 'PROJECT_DETAILS',
      description: 'Bestätigung der Bildungseinrichtung über die Anmeldung',
      uploaded: uploadedFiles.some(f => f.category === 'PROJECT_DETAILS')
    },
    {
      name: 'Kostenvoranschlag / Rechnung',
      required: true,
      category: 'PROJECT_DETAILS',
      description: 'Detaillierte Aufstellung aller Kosten der Weiterbildung',
      uploaded: uploadedFiles.some(f => f.category === 'PROJECT_DETAILS')
    },
    {
      name: 'Qualifikationsnachweise',
      required: false,
      category: 'QUALIFICATION',
      description: 'Zeugnisse, Zertifikate (falls relevant für die Weiterbildung)',
      uploaded: uploadedFiles.some(f => f.category === 'QUALIFICATION')
    },
  ]

  // Add conditional documents based on user data
  const conditionalDocuments = []
  
  if (state.currentApplication.qualification?.employmentStatus?.includes('SELBSTSTÄNDIG') || 
      state.currentApplication.qualification?.employmentStatus?.includes('FREIBERUFLICH')) {
    conditionalDocuments.push({
      name: 'Gewerbeanmeldung ODER Handelsregisterauszug',
      required: true,
      category: 'BUSINESS_REGISTRATION',
      description: 'Nachweis der selbstständigen/freiberuflichen Tätigkeit',
      uploaded: uploadedFiles.some(f => f.category === 'BUSINESS_REGISTRATION')
    })
  }

  if (state.currentApplication.qualification?.employmentStatus?.includes('ARBEITSLOS')) {
    conditionalDocuments.push({
      name: 'Bescheinigung der Arbeitsagentur',
      required: true,
      category: 'INCOME_PROOF',
      description: 'Aktuelle Bescheinigung über den Bezug von Arbeitslosengeld',
      uploaded: uploadedFiles.some(f => f.category === 'INCOME_PROOF')
    })
  }

  const allDocuments = [...requiredDocuments, ...conditionalDocuments]
  const requiredUploaded = allDocuments.filter(doc => doc.required).every(doc => doc.uploaded)
  const totalRequired = allDocuments.filter(doc => doc.required).length
  const totalUploaded = allDocuments.filter(doc => doc.uploaded).length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              href="/antrag/zusammenfassung"
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Zurück zur Zusammenfassung</span>
            </Link>
            <div className="text-sm text-gray-600">
              Schritt 4 von 5: Unterlagen hochladen
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
            <span>Fortschritt</span>
            <span>80%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill" style={{ width: '80%' }}></div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Unterlagen hochladen
            </h1>
            <p className="text-lg text-gray-600">
              Laden Sie alle erforderlichen Dokumente hoch. Die Dateien werden sicher gespeichert 
              und sind nur für die Antragsbearbeitung zugänglich.
            </p>
          </div>

          {/* BundID Notice for Non-Registered Users */}
          {!authState.isAuthenticated && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-3">
                <Info className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-blue-900">Hinweis für nicht registrierte Nutzer</h3>
                  <p className="text-sm text-blue-800 mt-1">
                    Als nicht registrierter Nutzer können Sie Ihren Antrag bis zur Einreichung vorbereiten. 
                    Für die finale Einreichung wird eine Authentifizierung über 
                    <strong> BundID</strong> oder eine <strong>Registrierung</strong> erforderlich sein.
                  </p>
                  <div className="mt-3 flex space-x-3">
                    <Link href="/portal" className="text-sm text-blue-600 hover:text-blue-800 underline">
                      Jetzt registrieren
                    </Link>
                    <span className="text-blue-400">|</span>
                    <span className="text-sm text-blue-600">
                      BundID-Verifikation bei Einreichung
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Upload Status */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Upload-Status</h2>
              <div className="flex items-center space-x-2">
                {requiredUploaded ? (
                  <>
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-green-900 font-medium">Alle Pflichtdokumente hochgeladen</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-5 w-5 text-yellow-600" />
                    <span className="text-sm text-yellow-900 font-medium">
                      {totalRequired - totalUploaded} Pflichtdokumente fehlen noch
                    </span>
                  </>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{totalUploaded}</div>
                <div className="text-sm text-gray-600">Dokumente hochgeladen</div>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-900">{totalRequired}</div>
                <div className="text-sm text-yellow-700">Pflichtdokumente</div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-900">{uploadedFiles.reduce((sum, file) => sum + file.size, 0) / (1024 * 1024)}</div>
                <div className="text-sm text-blue-700">MB Gesamtgröße</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Upload Area */}
            <div className="lg:col-span-2 space-y-6">
              {/* Identity Documents */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  <span>Identitätsnachweise</span>
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded">Pflicht</span>
                </h3>
                <FileUpload
                  onFileUpload={handleFileUpload}
                  onFileRemove={handleFileRemove}
                  category="IDENTITY"
                  uploadedFiles={uploadedFiles.filter(f => f.category === 'IDENTITY')}
                  required={true}
                  acceptedTypes={['.pdf', '.jpg', '.jpeg', '.png']}
                />
              </div>

              {/* Income Proof */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-green-600" />
                  <span>Einkommensnachweise</span>
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded">Pflicht</span>
                </h3>
                <FileUpload
                  onFileUpload={handleFileUpload}
                  onFileRemove={handleFileRemove}
                  category="INCOME_PROOF"
                  uploadedFiles={uploadedFiles.filter(f => f.category === 'INCOME_PROOF')}
                  required={true}
                  acceptedTypes={['.pdf', '.jpg', '.jpeg', '.png']}
                />
              </div>

              {/* Project Details */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-purple-600" />
                  <span>Weiterbildungsunterlagen</span>
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded">Pflicht</span>
                </h3>
                <FileUpload
                  onFileUpload={handleFileUpload}
                  onFileRemove={handleFileRemove}
                  category="PROJECT_DETAILS"
                  uploadedFiles={uploadedFiles.filter(f => f.category === 'PROJECT_DETAILS')}
                  required={true}
                  acceptedTypes={['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx']}
                />
              </div>

              {/* Conditional Documents */}
              {conditionalDocuments.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm border p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-orange-600" />
                    <span>Zusätzliche Nachweise</span>
                    <span className="text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded">Pflicht</span>
                  </h3>
                  <FileUpload
                    onFileUpload={handleFileUpload}
                    onFileRemove={handleFileRemove}
                    category="BUSINESS_REGISTRATION"
                    uploadedFiles={uploadedFiles.filter(f => f.category === 'BUSINESS_REGISTRATION')}
                    required={true}
                    acceptedTypes={['.pdf', '.jpg', '.jpeg', '.png']}
                  />
                </div>
              )}

              {/* Optional Documents */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-gray-600" />
                  <span>Weitere Unterlagen (optional)</span>
                </h3>
                <FileUpload
                  onFileUpload={handleFileUpload}
                  onFileRemove={handleFileRemove}
                  category="OTHER"
                  uploadedFiles={uploadedFiles.filter(f => f.category === 'OTHER')}
                  required={false}
                  acceptedTypes={['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx']}
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Document Checklist */}
              <DocumentChecklist documents={allDocuments} />

              {/* Help Information */}
              <div className="bg-blue-50 rounded-lg border border-blue-200 p-4">
                <h4 className="font-semibold text-blue-900 mb-3">Hilfe zum Upload</h4>
                <ul className="text-sm text-blue-800 space-y-2">
                  <li>• Dateien per Drag & Drop oder Auswahl hochladen</li>
                  <li>• Maximale Dateigröße: 10 MB pro Datei</li>
                  <li>• Unterstützte Formate: PDF, JPG, PNG, DOC, DOCX</li>
                  <li>• Mehrere Dateien pro Kategorie möglich</li>
                  <li>• Alle Pflichtdokumente sind erforderlich</li>
                </ul>
              </div>

              {/* Contact Support */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Benötigen Sie Hilfe?</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Bei Fragen zum Dokumenten-Upload wenden Sie sich an unseren Support.
                </p>
                <div className="space-y-2">
                  <a 
                    href="tel:0391-56789-123"
                    className="block text-sm text-blue-600 hover:text-blue-800"
                  >
                    📞 0391 56789-123
                  </a>
                  <a 
                    href="mailto:support@ib-sachsen-anhalt.de"
                    className="block text-sm text-blue-600 hover:text-blue-800"
                  >
                    ✉️ support@ib-sachsen-anhalt.de
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8">
            <StepNavigation
              currentStep={4}
              totalSteps={5}
              onPrevious={handlePrevious}
              onNext={handleNext}
              canGoNext={requiredUploaded}
              isLoading={isLoading}
              nextButtonText="Weiter zur Einreichung"
            />
          </div>
        </div>
      </main>
    </div>
  )
}