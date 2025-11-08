'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save, CheckCircle, AlertTriangle, UserPlus, X } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useApplication, useApplicationActions } from '@/contexts/ApplicationContext'
import { useAuth, useAuthActions } from '@/contexts/AuthContext'
import { partialApplicationDataSchema } from '@/lib/validation/partialSchemas'
import { FormField, Input, Select, Textarea, Checkbox, FormSection } from '@/components/ui/FormField'
import { StepNavigation } from '@/components/ui/ProgressIndicator'
import { VerificationBanner } from '@/components/ui/VerificationBanner'
import { ApplicationData } from '@/types/application'

export default function DataCollectionPage() {
  const router = useRouter()
  const { state } = useApplication()
  const { nextStep, previousStep, updateApplicationData } = useApplicationActions()
  const { state: authState } = useAuth()
  const { register: registerUser } = useAuthActions()

  const [isLoading, setIsLoading] = useState(false)
  const [autoSaveStatus, setAutoSaveStatus] = useState<'saved' | 'saving' | 'error' | null>(null)
  const [showRegistrationBanner, setShowRegistrationBanner] = useState(true)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isDirty },
  } = useForm<Partial<ApplicationData>>({
    resolver: zodResolver(partialApplicationDataSchema),
    defaultValues: {
      ...state.currentApplication,
      subsidyFraudAcknowledged: state.currentApplication?.subsidyFraudAcknowledged || false,
      productDetailsAcknowledged: state.currentApplication?.productDetailsAcknowledged || false,
      applicantDeclaration: state.currentApplication?.applicantDeclaration || false,
    },
  })

  // Auto-save functionality
  const watchedValues = watch()
  useEffect(() => {
    if (isDirty && state.currentApplication?.id) {
      console.log('Auto-saving data:', watchedValues)
      setAutoSaveStatus('saving')
      const timer = setTimeout(() => {
        updateApplicationData(watchedValues)
        setAutoSaveStatus('saved')
        setTimeout(() => setAutoSaveStatus(null), 2000)
      }, 1000)

      return () => clearTimeout(timer)
    }
  }, [watchedValues, isDirty, updateApplicationData, state.currentApplication?.id])

  const onSubmit = async (data: Partial<ApplicationData>) => {
    setIsLoading(true)
    try {
      updateApplicationData(data)
      nextStep()
      router.push('/antrag/zusammenfassung')
    } catch (error) {
      console.error('Error saving data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handlePrevious = () => {
    previousStep()
    router.push('/antrag/vorabpruefung')
  }

  if (!state.selectedProgram) {
    router.push('/fordersuche')
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Modern Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-slate-200/60 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <Link
              href="/antrag/vorabpruefung"
              className="group flex items-center space-x-3 text-slate-600 hover:text-primary transition-all duration-200"
            >
              <div className="p-1 rounded-lg bg-slate-100 group-hover:bg-primary/10 transition-colors">
                <ArrowLeft className="h-4 w-4" />
              </div>
              <span className="font-medium">Zurück</span>
            </Link>
            <div className="flex items-center space-x-6">
              {autoSaveStatus && (
                <div className="flex items-center space-x-2 text-sm bg-slate-50 px-3 py-1.5 rounded-full">
                  {autoSaveStatus === 'saving' && (
                    <>
                      <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-primary border-t-transparent"></div>
                      <span className="text-slate-600 font-medium">Speichert...</span>
                    </>
                  )}
                  {autoSaveStatus === 'saved' && (
                    <>
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="text-emerald-600 font-medium">Gespeichert</span>
                    </>
                  )}
                  {autoSaveStatus === 'error' && (
                    <>
                      <AlertTriangle className="h-3.5 w-3.5 text-red-500" />
                      <span className="text-red-600 font-medium">Fehler beim Speichern</span>
                    </>
                  )}
                </div>
              )}
              <div className="text-sm">
                <div className="text-slate-500 text-xs uppercase tracking-wide font-semibold">Schritt 2 von 5</div>
                <div className="text-slate-900 font-semibold">Datenerfassung</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Modern Progress Bar */}
      <div className="bg-white border-b border-slate-100">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between text-sm mb-3">
            <span className="text-slate-600 font-medium">Fortschritt</span>
            <span className="text-primary font-semibold">40% abgeschlossen</span>
          </div>
          <div className="relative">
            <div className="progress-bar h-3 bg-slate-100">
              <div className="progress-bar-fill bg-gradient-to-r from-primary to-accent shadow-sm" style={{ width: '40%' }}></div>
            </div>
            <div className="absolute -top-1 left-0 w-full flex justify-between">
              <div className="w-2 h-2 rounded-full bg-primary shadow-sm"></div>
              <div className="w-2 h-2 rounded-full bg-primary shadow-sm"></div>
              <div className="w-2 h-2 rounded-full bg-slate-300"></div>
              <div className="w-2 h-2 rounded-full bg-slate-300"></div>
              <div className="w-2 h-2 rounded-full bg-slate-300"></div>
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-6 py-12">
        <div className="max-w-5xl mx-auto">
          {/* Anonymous User Banner */}
          {authState.isAnonymous && showRegistrationBanner && (
            <div className="mb-8 bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-2xl p-6 shadow-lg">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                      <UserPlus className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-blue-900 mb-2">
                      Sichern Sie Ihre Daten – Jetzt registrieren!
                    </h3>
                    <p className="text-blue-800 mb-4">
                      Sie befinden sich im <strong>anonymen Modus</strong>. Ihre Daten werden nur lokal im Browser gespeichert.
                      Erstellen Sie ein kostenloses Konto, um:
                    </p>
                    <ul className="text-blue-800 space-y-1 mb-4">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-blue-600 flex-shrink-0" />
                        <span>Ihre Anträge sicher zu speichern und von überall darauf zuzugreifen</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-blue-600 flex-shrink-0" />
                        <span>Den Status Ihrer Anträge zu verfolgen</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-blue-600 flex-shrink-0" />
                        <span>Benachrichtigungen über Änderungen zu erhalten</span>
                      </li>
                    </ul>
                    <div className="flex space-x-3">
                      <Link
                        href="/portal"
                        className="btn-primary"
                      >
                        Jetzt registrieren
                      </Link>
                      <button
                        onClick={() => setShowRegistrationBanner(false)}
                        className="btn-outline"
                      >
                        Später
                      </button>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowRegistrationBanner(false)}
                  className="ml-4 p-1 hover:bg-blue-100 rounded-lg transition-colors"
                >
                  <X className="h-5 w-5 text-blue-600" />
                </button>
              </div>
            </div>
          )}

          {/* Verification Banner for unverified users */}
          {authState.user && !authState.isAnonymous && (
            <VerificationBanner programId={state.selectedProgram?.id} />
          )}

          {/* Modern Page Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
              Schritt 2: Datenerfassung
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Erfassung der
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Antragsdaten</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Bitte füllen Sie alle Abschnitte sorgfältig aus. Ihre Daten werden automatisch gespeichert
              und können jederzeit bearbeitet werden.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
            {/* Section 1: Belehrung Subventionsbetrug */}
            <FormSection
              title="1. Belehrung Subventionsbetrug"
              description="Bitte lesen Sie die folgende Belehrung aufmerksam durch und bestätigen Sie diese."
            >
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6 mb-6 shadow-sm">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <AlertTriangle className="h-6 w-6 text-amber-600 mt-1" />
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-900 mb-3 text-lg">
                      Wichtiger Hinweis zu Subventionsbetrug
                    </h4>
                    <p className="text-amber-800 mb-4 leading-relaxed">
                      Nach § 264 des Strafgesetzbuches wird mit Freiheitsstrafe bis zu fünf Jahren oder mit Geldstrafe bestraft,
                      wer Subventionen dadurch erschleicht, dass er:
                    </p>
                    <ul className="text-amber-800 space-y-2 mb-4 ml-4">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-amber-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        über subventionserhebliche Tatsachen unrichtige oder unvollständige Angaben macht,
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-amber-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        die Verwendung einer Subvention entgegen dem Subventionszweck verändert.
                      </li>
                    </ul>
                    <p className="text-amber-800 font-medium">
                      Als Subvention gelten auch Steuervorteile, die als Investitionshilfen gewährt werden.
                    </p>
                  </div>
                </div>
              </div>
              
              <Checkbox
                {...register('subsidyFraudAcknowledged', {
                  required: 'Bestätigung ist erforderlich'
                })}
                checked={watch('subsidyFraudAcknowledged')}
                onChange={(e) => {
                  setValue('subsidyFraudAcknowledged', e.target.checked, { shouldDirty: true, shouldValidate: true })
                }}
                label="Ich habe die Belehrung über Subventionsbetrug zur Kenntnis genommen und bestätige, dass alle meine Angaben der Wahrheit entsprechen."
                error={!!errors.subsidyFraudAcknowledged}
              />
              {errors.subsidyFraudAcknowledged && (
                <p className="form-error">{errors.subsidyFraudAcknowledged.message}</p>
              )}
            </FormSection>

            {/* Section 2: Produktdetails */}
            <FormSection
              title="2. Produktdetails"
              description="Bestätigung der Programmdetails und Förderbedingungen."
            >
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-2xl p-6 mb-6 shadow-sm">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-blue-600 mt-1" />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 mb-4 text-lg">
                      Förderprogramm: {state.selectedProgram.name}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-blue-900">Anbieter:</span>
                        <span className="text-blue-800">{state.selectedProgram.provider}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-blue-900">Förderart:</span>
                        <span className="text-blue-800">{state.selectedProgram.type}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-blue-900">Fördersumme:</span>
                        <span className="text-blue-800 font-bold">
                          {state.selectedProgram.amount.min.toLocaleString("de-DE")} - {state.selectedProgram.amount.max.toLocaleString("de-DE")} €
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-blue-900">Bearbeitungszeit:</span>
                        <span className="text-blue-800">{state.selectedProgram.processingTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <Checkbox
                {...register('productDetailsAcknowledged', {
                  required: 'Bestätigung ist erforderlich'
                })}
                checked={watch('productDetailsAcknowledged')}
                onChange={(e) => {
                  setValue('productDetailsAcknowledged', e.target.checked, { shouldDirty: true, shouldValidate: true })
                }}
                label="Ich bestätige, dass ich die Produktdetails und Förderbedingungen zur Kenntnis genommen habe und mit diesen einverstanden bin."
                error={!!errors.productDetailsAcknowledged}
              />
              {errors.productDetailsAcknowledged && (
                <p className="form-error">{errors.productDetailsAcknowledged.message}</p>
              )}
            </FormSection>

            {/* Section 3: Persönliche Daten */}
            <FormSection
              title="3. Persönliche Daten"
              description="Ihre persönlichen Angaben für die Antragsbearbeitung."
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <FormField label="Anrede" required error={errors.personalData?.salutation?.message}>
                  <Select
                    {...register('personalData.salutation')}
                    options={[
                      { value: 'HERR', label: 'Herr' },
                      { value: 'FRAU', label: 'Frau' },
                      { value: 'DIVERS', label: 'Divers' }
                    ]}
                    placeholder="Bitte wählen"
                    error={!!errors.personalData?.salutation}
                  />
                </FormField>

                <FormField label="Titel" error={errors.personalData?.title?.message}>
                  <Input
                    {...register('personalData.title')}
                    placeholder="Dr., Prof., etc."
                    error={!!errors.personalData?.title}
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <FormField label="Vorname" required error={errors.personalData?.firstName?.message}>
                  <Input
                    {...register('personalData.firstName')}
                    placeholder="Max"
                    error={!!errors.personalData?.firstName}
                  />
                </FormField>

                <FormField label="Nachname" required error={errors.personalData?.lastName?.message}>
                  <Input
                    {...register('personalData.lastName')}
                    placeholder="Mustermann"
                    error={!!errors.personalData?.lastName}
                  />
                </FormField>
              </div>

              <div className="flex items-center mt-8 mb-6">
                <div className="flex-1 border-t border-slate-200"></div>
                <h4 className="px-4 font-bold text-slate-900 bg-slate-50 rounded-full py-2 text-sm uppercase tracking-wide">Adresse</h4>
                <div className="flex-1 border-t border-slate-200"></div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="md:col-span-3">
                  <FormField label="Straße" required error={errors.personalData?.address?.street?.message}>
                    <Input
                      {...register('personalData.address.street')}
                      placeholder="Musterstraße"
                      error={!!errors.personalData?.address?.street}
                    />
                  </FormField>
                </div>
                <FormField label="Hausnummer" required error={errors.personalData?.address?.houseNumber?.message}>
                  <Input
                    {...register('personalData.address.houseNumber')}
                    placeholder="123"
                    error={!!errors.personalData?.address?.houseNumber}
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <FormField label="PLZ" required error={errors.personalData?.address?.postalCode?.message}>
                  <Input
                    {...register('personalData.address.postalCode')}
                    placeholder="12345"
                    error={!!errors.personalData?.address?.postalCode}
                  />
                </FormField>

                <FormField label="Ort" required error={errors.personalData?.address?.city?.message}>
                  <Input
                    {...register('personalData.address.city')}
                    placeholder="Demo Stadt"
                    error={!!errors.personalData?.address?.city}
                  />
                </FormField>

                <FormField label="Land" required error={errors.personalData?.address?.country?.message}>
                  <Select
                    {...register('personalData.address.country')}
                    options={[
                      { value: 'Deutschland', label: 'Deutschland' },
                      { value: 'Österreich', label: 'Österreich' },
                      { value: 'Schweiz', label: 'Schweiz' }
                    ]}
                    placeholder="Land wählen"
                    error={!!errors.personalData?.address?.country}
                  />
                </FormField>
              </div>

              <FormField label="Landkreis" required error={errors.personalData?.address?.district?.message}>
                <Input
                  {...register('personalData.address.district')}
                  placeholder="Demo Stadt"
                  error={!!errors.personalData?.address?.district}
                />
              </FormField>

              <div className="flex items-center mt-8 mb-6">
                <div className="flex-1 border-t border-slate-200"></div>
                <h4 className="px-4 font-bold text-slate-900 bg-slate-50 rounded-full py-2 text-sm uppercase tracking-wide">Ausweisdokument</h4>
                <div className="flex-1 border-t border-slate-200"></div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <FormField label="Staatsangehörigkeit" required error={errors.personalData?.identityDocument?.nationality?.message}>
                  <Input
                    {...register('personalData.identityDocument.nationality')}
                    placeholder="deutsch"
                    error={!!errors.personalData?.identityDocument?.nationality}
                  />
                </FormField>

                <FormField label="Dokumenttyp" required error={errors.personalData?.identityDocument?.documentType?.message}>
                  <Select
                    {...register('personalData.identityDocument.documentType')}
                    options={[
                      { value: 'PERSONALAUSWEIS', label: 'Personalausweis' },
                      { value: 'REISEPASS', label: 'Reisepass' },
                      { value: 'EU_ID', label: 'EU-Personalausweis' }
                    ]}
                    placeholder="Dokumenttyp wählen"
                    error={!!errors.personalData?.identityDocument?.documentType}
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <FormField label="Dokumentnummer" required error={errors.personalData?.identityDocument?.documentNumber?.message}>
                  <Input
                    {...register('personalData.identityDocument.documentNumber')}
                    placeholder="T12345678"
                    error={!!errors.personalData?.identityDocument?.documentNumber}
                  />
                </FormField>

                <FormField label="Ausstellende Behörde" required error={errors.personalData?.identityDocument?.issuingAuthority?.message}>
                  <Input
                    {...register('personalData.identityDocument.issuingAuthority')}
                    placeholder="Stadt Demo Stadt"
                    error={!!errors.personalData?.identityDocument?.issuingAuthority}
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <FormField label="Ausstellungsdatum" required error={errors.personalData?.identityDocument?.issueDate?.message}>
                  <Input
                    type="date"
                    {...register('personalData.identityDocument.issueDate')}
                    error={!!errors.personalData?.identityDocument?.issueDate}
                  />
                </FormField>

                <FormField label="Ablaufdatum" required error={errors.personalData?.identityDocument?.expiryDate?.message}>
                  <Input
                    type="date"
                    {...register('personalData.identityDocument.expiryDate')}
                    error={!!errors.personalData?.identityDocument?.expiryDate}
                  />
                </FormField>
              </div>

              <div className="flex items-center mt-8 mb-6">
                <div className="flex-1 border-t border-slate-200"></div>
                <h4 className="px-4 font-bold text-slate-900 bg-slate-50 rounded-full py-2 text-sm uppercase tracking-wide">Kontaktdaten</h4>
                <div className="flex-1 border-t border-slate-200"></div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <FormField label="E-Mail" required error={errors.personalData?.contact?.email?.message}>
                  <Input
                    type="email"
                    {...register('personalData.contact.email')}
                    placeholder="max.mustermann@email.de"
                    error={!!errors.personalData?.contact?.email}
                  />
                </FormField>

                <FormField label="Telefon" required error={errors.personalData?.contact?.phone?.message}>
                  <Input
                    type="tel"
                    {...register('personalData.contact.phone')}
                    placeholder="0800 1234567"
                    error={!!errors.personalData?.contact?.phone}
                  />
                </FormField>
              </div>

              <FormField label="Mobil (optional)" error={errors.personalData?.contact?.mobile?.message}>
                <Input
                  type="tel"
                  {...register('personalData.contact.mobile')}
                  placeholder="0175 1234567"
                  error={!!errors.personalData?.contact?.mobile}
                />
              </FormField>
            </FormSection>

            {/* Section 4: Qualifikation */}
            <FormSection
              title="4. Qualifikation"
              description="Angaben zu Ihrer beruflichen Qualifikation und aktuellen Beschäftigung."
            >
              <FormField label="Qualifikationsstufe" required error={errors.qualification?.qualificationLevel?.message}>
                <Select
                  {...register('qualification.qualificationLevel')}
                  options={[
                    { value: 'OHNE_ABSCHLUSS', label: 'Ohne Abschluss' },
                    { value: 'HAUPTSCHULE', label: 'Hauptschulabschluss' },
                    { value: 'REALSCHULE', label: 'Realschulabschluss' },
                    { value: 'GYMNASIUM', label: 'Abitur' },
                    { value: 'AUSBILDUNG', label: 'Berufsausbildung' },
                    { value: 'MEISTER', label: 'Meister/Techniker' },
                    { value: 'BACHELOR', label: 'Bachelor' },
                    { value: 'MASTER', label: 'Master/Diplom' },
                    { value: 'PROMOTION', label: 'Promotion' }
                  ]}
                  placeholder="Qualifikation wählen"
                  error={!!errors.qualification?.qualificationLevel}
                />
              </FormField>

              <FormField 
                label="Beschäftigungsverhältnis" 
                required 
                error={errors.qualification?.employmentStatus?.message}
                hint="Mehrfachauswahl möglich"
              >
                <div className="space-y-2">
                  {[
                    { value: 'ANGESTELLT', label: 'Angestellt' },
                    { value: 'SELBSTSTÄNDIG', label: 'Selbstständig' },
                    { value: 'FREIBERUFLICH', label: 'Freiberuflich' },
                    { value: 'ARBEITSLOS', label: 'Arbeitslos' },
                    { value: 'STUDENT', label: 'Student/in' },
                    { value: 'RENTNER', label: 'Rentner/in' },
                    { value: 'ELTERNZEIT', label: 'Elternzeit' }
                  ].map((option) => (
                    <Checkbox
                      key={option.value}
                      {...register('qualification.employmentStatus')}
                      value={option.value}
                      label={option.label}
                    />
                  ))}
                </div>
              </FormField>

              <FormField label="Monatliches Bruttoeinkommen (€)" required error={errors.qualification?.monthlyGrossIncome?.message}>
                <Input
                  type="number"
                  {...register('qualification.monthlyGrossIncome', { valueAsNumber: true })}
                  placeholder="2500"
                  error={!!errors.qualification?.monthlyGrossIncome}
                />
              </FormField>

              <FormField label="Aktueller Arbeitgeber (optional)" error={errors.qualification?.currentEmployer?.message}>
                <Input
                  {...register('qualification.currentEmployer')}
                  placeholder="Firma GmbH"
                  error={!!errors.qualification?.currentEmployer}
                />
              </FormField>

              <FormField label="Berufsbezeichnung (optional)" error={errors.qualification?.jobTitle?.message}>
                <Input
                  {...register('qualification.jobTitle')}
                  placeholder="Softwareentwickler"
                  error={!!errors.qualification?.jobTitle}
                />
              </FormField>
            </FormSection>

            {/* Section 5: Vorhaben */}
            <FormSection
              title="5. Vorhaben"
              description="Beschreibung Ihres geplanten Weiterbildungsvorhabens."
            >
              <FormField label="Vorhabenbezeichnung" required error={errors.project?.projectName?.message}>
                <Input
                  {...register('project.projectName')}
                  placeholder="z.B. Weiterbildung Digital Marketing"
                  error={!!errors.project?.projectName}
                />
              </FormField>

              <h4 className="font-semibold text-gray-900 mt-6 mb-4">Anmeldezeitraum</h4>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <FormField label="Anmeldung von" required error={errors.project?.registrationPeriod?.startDate?.message}>
                  <Input
                    type="date"
                    {...register('project.registrationPeriod.startDate')}
                    error={!!errors.project?.registrationPeriod?.startDate}
                  />
                </FormField>

                <FormField label="Anmeldung bis" required error={errors.project?.registrationPeriod?.endDate?.message}>
                  <Input
                    type="date"
                    {...register('project.registrationPeriod.endDate')}
                    error={!!errors.project?.registrationPeriod?.endDate}
                  />
                </FormField>
              </div>

              <h4 className="font-semibold text-gray-900 mt-6 mb-4">Durchführungszeitraum</h4>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <FormField label="Beginn" required error={errors.project?.implementationPeriod?.startDate?.message}>
                  <Input
                    type="date"
                    {...register('project.implementationPeriod.startDate')}
                    error={!!errors.project?.implementationPeriod?.startDate}
                  />
                </FormField>

                <FormField label="Ende" required error={errors.project?.implementationPeriod?.endDate?.message}>
                  <Input
                    type="date"
                    {...register('project.implementationPeriod.endDate')}
                    error={!!errors.project?.implementationPeriod?.endDate}
                  />
                </FormField>
              </div>

              <FormField 
                label="Motivation / Begründung der Notwendigkeit" 
                required 
                error={errors.project?.motivation?.message}
                hint="Beschreiben Sie, warum diese Weiterbildung für Sie beruflich wichtig ist (min. 10 Zeichen)"
              >
                <Textarea
                  {...register('project.motivation')}
                  placeholder="Die Weiterbildung ist notwendig, um..."
                  rows={4}
                  error={!!errors.project?.motivation}
                />
              </FormField>

              <FormField 
                label="Erwartete Ergebnisse (optional)" 
                error={errors.project?.expectedOutcome?.message}
                hint="Was möchten Sie durch die Weiterbildung erreichen?"
              >
                <Textarea
                  {...register('project.expectedOutcome')}
                  placeholder="Nach der Weiterbildung werde ich in der Lage sein..."
                  rows={3}
                  error={!!errors.project?.expectedOutcome}
                />
              </FormField>
            </FormSection>

            {/* Section 6: Finanzierungsplan */}
            <FormSection
              title="6. Finanzierungsplan"
              description="Detaillierte Aufstellung der Kosten und Finanzierung Ihres Vorhabens."
            >
              <h4 className="font-semibold text-gray-900 mb-4">Ausgaben</h4>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <FormField label="Teilnahmegebühr (€)" required error={errors.financialPlan?.expenses?.participationFee?.message}>
                  <Input
                    type="number"
                    step="0.01"
                    {...register('financialPlan.expenses.participationFee', { valueAsNumber: true })}
                    placeholder="1500.00"
                    error={!!errors.financialPlan?.expenses?.participationFee}
                  />
                </FormField>

                <FormField label="Fahrtkosten (€)" error={errors.financialPlan?.expenses?.travelCosts?.message}>
                  <Input
                    type="number"
                    step="0.01"
                    {...register('financialPlan.expenses.travelCosts', { valueAsNumber: true })}
                    placeholder="250.00"
                    error={!!errors.financialPlan?.expenses?.travelCosts}
                  />
                </FormField>

                <FormField label="Übernachtungskosten (€)" error={errors.financialPlan?.expenses?.accommodationCosts?.message}>
                  <Input
                    type="number"
                    step="0.01"
                    {...register('financialPlan.expenses.accommodationCosts', { valueAsNumber: true })}
                    placeholder="400.00"
                    error={!!errors.financialPlan?.expenses?.accommodationCosts}
                  />
                </FormField>

                <FormField label="Kinderbetreuungskosten (€)" error={errors.financialPlan?.expenses?.childcareCosts?.message}>
                  <Input
                    type="number"
                    step="0.01"
                    {...register('financialPlan.expenses.childcareCosts', { valueAsNumber: true })}
                    placeholder="150.00"
                    error={!!errors.financialPlan?.expenses?.childcareCosts}
                  />
                </FormField>

                <FormField label="Sonstige Kosten (€)" error={errors.financialPlan?.expenses?.otherCosts?.message}>
                  <Input
                    type="number"
                    step="0.01"
                    {...register('financialPlan.expenses.otherCosts', { valueAsNumber: true })}
                    placeholder="100.00"
                    error={!!errors.financialPlan?.expenses?.otherCosts}
                  />
                </FormField>

                <FormField label="Gesamtausgaben (€)" required error={errors.financialPlan?.expenses?.total?.message}>
                  <Input
                    type="number"
                    step="0.01"
                    {...register('financialPlan.expenses.total', { valueAsNumber: true })}
                    placeholder="2400.00"
                    error={!!errors.financialPlan?.expenses?.total}
                    className="font-semibold bg-gray-50"
                  />
                </FormField>
              </div>

              <h4 className="font-semibold text-gray-900 mt-6 mb-4">Finanzierung</h4>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <FormField label="Eigenmittel (€)" required error={errors.financialPlan?.financing?.ownContribution?.message}>
                  <Input
                    type="number"
                    step="0.01"
                    {...register('financialPlan.financing.ownContribution', { valueAsNumber: true })}
                    placeholder="240.00"
                    error={!!errors.financialPlan?.financing?.ownContribution}
                  />
                </FormField>

                <FormField label="Beantragte Zuwendung (€)" required error={errors.financialPlan?.financing?.requestedGrant?.message}>
                  <Input
                    type="number"
                    step="0.01"
                    {...register('financialPlan.financing.requestedGrant', { valueAsNumber: true })}
                    placeholder="2160.00"
                    error={!!errors.financialPlan?.financing?.requestedGrant}
                  />
                </FormField>

                <FormField label="Weitere Finanzierung (€)" error={errors.financialPlan?.financing?.otherFunding?.message}>
                  <Input
                    type="number"
                    step="0.01"
                    {...register('financialPlan.financing.otherFunding', { valueAsNumber: true })}
                    placeholder="0.00"
                    error={!!errors.financialPlan?.financing?.otherFunding}
                  />
                </FormField>

                <FormField label="Gesamtfinanzierung (€)" required error={errors.financialPlan?.financing?.total?.message}>
                  <Input
                    type="number"
                    step="0.01"
                    {...register('financialPlan.financing.total', { valueAsNumber: true })}
                    placeholder="2400.00"
                    error={!!errors.financialPlan?.financing?.total}
                    className="font-semibold bg-gray-50"
                  />
                </FormField>
              </div>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h5 className="font-semibold text-blue-900 mb-2">Hinweis zur Finanzierung</h5>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Die Gesamtausgaben müssen mit der Gesamtfinanzierung übereinstimmen</li>
                  <li>• Der Eigenanteil muss mindestens 10% der Gesamtkosten betragen</li>
                  <li>• Die maximale Förderung beträgt 90% der zuwendungsfähigen Ausgaben</li>
                </ul>
              </div>

              <div className="mt-4">
                <FormField 
                  label="Sonstige Förderungen" 
                  required 
                  error={errors.financialPlan?.hasOtherFunding?.message}
                >
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        {...register('financialPlan.hasOtherFunding')}
                        value="false"
                        id="no-other-funding"
                        className="form-radio"
                      />
                      <label htmlFor="no-other-funding" className="text-sm text-gray-700">
                        Nein, es werden keine anderen öffentlichen Mittel beantragt
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        {...register('financialPlan.hasOtherFunding')}
                        value="true"
                        id="has-other-funding"
                        className="form-radio"
                      />
                      <label htmlFor="has-other-funding" className="text-sm text-gray-700">
                        Ja, es werden andere öffentliche Mittel beantragt
                      </label>
                    </div>
                  </div>
                </FormField>

                {watch('financialPlan.hasOtherFunding') === 'true' && (
                  <FormField 
                    label="Details zu anderen Förderungen" 
                    required 
                    error={errors.financialPlan?.otherFundingDetails?.message}
                    className="mt-4"
                  >
                    <Textarea
                      {...register('financialPlan.otherFundingDetails')}
                      placeholder="Bitte beschreiben Sie die anderen beantragten Förderungen..."
                      rows={3}
                      error={!!errors.financialPlan?.otherFundingDetails}
                    />
                  </FormField>
                )}
              </div>
            </FormSection>

            {/* Section 7: Erklärung des Antragsstellers */}
            <FormSection
              title="7. Erklärung des Antragsstellers"
              description="Abschließende Bestätigung der Richtigkeit Ihrer Angaben."
            >
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-800">
                  Hiermit erkläre ich, dass alle meine Angaben vollständig und wahrheitsgemäß sind. 
                  Mir ist bekannt, dass unvollständige oder unrichtige Angaben zur Versagung oder 
                  Rückforderung der Förderung führen können.
                </p>
              </div>
              
              <Checkbox
                {...register('applicantDeclaration', {
                  required: 'Bestätigung ist erforderlich'
                })}
                checked={watch('applicantDeclaration')}
                onChange={(e) => {
                  setValue('applicantDeclaration', e.target.checked, { shouldDirty: true, shouldValidate: true })
                }}
                label="Ich bestätige, dass alle meine Angaben vollständig und wahrheitsgemäß sind und erkläre mich mit der Verarbeitung meiner Daten zum Zweck der Antragsbearbeitung einverstanden."
                error={!!errors.applicantDeclaration}
              />
              {errors.applicantDeclaration && (
                <p className="form-error">{errors.applicantDeclaration.message}</p>
              )}
            </FormSection>

            {/* Navigation */}
            <StepNavigation
              currentStep={2}
              totalSteps={5}
              onPrevious={handlePrevious}
              onNext={handleSubmit(onSubmit)}
              isLoading={isLoading}
              nextButtonText="Weiter zur Zusammenfassung"
            />
          </form>
        </div>
      </main>
    </div>
  )
}