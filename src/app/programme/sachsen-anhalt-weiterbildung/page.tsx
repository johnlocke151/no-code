import Link from 'next/link'
import { ArrowLeft, ArrowRight, Euro, Clock, Users, FileText, CheckCircle, Phone, Mail, MapPin } from 'lucide-react'

export default function SachsenAnhaltWeiterbildungPage() {
  const program = {
    id: 'sachsen-anhalt-weiterbildung',
    name: 'Sachsen-Anhalt WEITERBILDUNG',
    provider: 'Investitionsbank Sachsen-Anhalt',
    category: 'WEITERBILDUNG',
    type: 'ZUSCHUSS',
    amount: {
      min: 500,
      max: 8000,
      currency: 'EUR'
    },
    processingTime: '4-6 Wochen',
    description: 'Förderung der beruflichen Weiterbildung für Privatpersonen, Freiberufler und kleine Unternehmen zur Stärkung der beruflichen Qualifikation und Anpassung an neue Technologien.',
    detailedDescription: `Das Förderprogramm "Sachsen-Anhalt WEITERBILDUNG" unterstützt Privatpersonen, Freiberufler und Beschäftigte kleiner Unternehmen bei der beruflichen Weiterbildung. 

Ziel ist es, die beruflichen Qualifikationen zu stärken, die Anpassung an neue Technologien zu fördern und die Beschäftigungsfähigkeit zu erhöhen. Die Förderung erfolgt als nicht rückzahlbarer Zuschuss zu den Weiterbildungskosten.

Das Programm richtet sich insbesondere an Personen, die sich durch eine Weiterbildungsmaßnahme neue berufliche Perspektiven erschließen oder ihre bestehenden Qualifikationen erweitern möchten.`,
    targetAudience: [
      'Privatpersonen mit Hauptwohnsitz in Sachsen-Anhalt',
      'Freiberufler mit Tätigkeitsschwerpunkt in Sachsen-Anhalt',
      'Beschäftigte kleiner Unternehmen (bis 50 Mitarbeiter)'
    ],
    requirements: [
      'Hauptwohnsitz oder Tätigkeitsschwerpunkt in Sachsen-Anhalt',
      'Mindestalter 25 Jahre',
      'Berufstätigkeit, Arbeitslosigkeit oder Elternzeit',
      'Weiterbildungsmaßnahme muss zertifiziert und anerkannt sein',
      'Eigenanteil von mindestens 10% der Gesamtkosten',
      'Weiterbildung darf noch nicht begonnen haben',
      'Nachweis der beruflichen Notwendigkeit der Weiterbildung'
    ],
    fundingDetails: {
      minAmount: 500,
      maxAmount: 8000,
      fundingRate: '90%',
      ownContribution: '10%',
      additionalInfo: 'Die Förderung beträgt maximal 90% der zuwendungsfähigen Ausgaben, höchstens jedoch 8.000 Euro pro Person und Kalenderjahr.'
    },
    eligibleCosts: [
      'Teilnahmegebühren für Weiterbildungsmaßnahmen',
      'Prüfungsgebühren',
      'Fahrtkosten (bei Entfernung über 25 km)',
      'Übernachtungskosten (bei mehrtägigen Maßnahmen)',
      'Kinderbetreuungskosten während der Weiterbildung'
    ],
    documents: [
      'Antragsformular (vollständig ausgefüllt)',
      'Personalausweis oder Reisepass',
      'Einkommensnachweise der letzten 3 Monate',
      'Anmeldebestätigung der Weiterbildungsmaßnahme',
      'Detaillierter Kostenvoranschlag',
      'Nachweis der beruflichen Qualifikation',
      'Bei Arbeitslosen: Bescheinigung der Arbeitsagentur',
      'Bei Freiberuflern: Gewerbeanmeldung oder Nachweis der freiberuflichen Tätigkeit'
    ],
    process: [
      {
        step: 1,
        title: 'Vorabprüfung',
        description: 'Prüfung der Förderfähigkeit Ihres Vorhabens'
      },
      {
        step: 2,
        title: 'Antragstellung',
        description: 'Einreichung des vollständigen Antrags mit allen Unterlagen'
      },
      {
        step: 3,
        title: 'Prüfung',
        description: 'Inhaltliche und formale Prüfung durch unsere Sachbearbeiter'
      },
      {
        step: 4,
        title: 'Bewilligung',
        description: 'Bewilligungsbescheid und Freigabe der Weiterbildung'
      },
      {
        step: 5,
        title: 'Durchführung',
        description: 'Durchführung der Weiterbildungsmaßnahme'
      },
      {
        step: 6,
        title: 'Verwendungsnachweis',
        description: 'Nachweis der ordnungsgemäßen Verwendung der Mittel'
      }
    ],
    contact: {
      department: 'Team Weiterbildungsförderung',
      name: 'Frau Schmidt',
      phone: '0391 56789-123',
      email: 'weiterbildung@ib-sachsen-anhalt.de',
      address: 'Domplatz 12, 39104 Magdeburg',
      hours: 'Mo-Do: 8:00-16:00 Uhr, Fr: 8:00-14:00 Uhr'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/fordersuche" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5" />
              <span>Zurück zur Fördersuche</span>
            </Link>
            <Link href="/portal" className="btn-secondary">
              Zum Kundenportal
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Program Header */}
        <div className="bg-white rounded-lg shadow-sm border mb-8">
          <div className="p-8">
            <div className="flex justify-between items-start mb-6">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {program.name}
                </h1>
                <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                  <span className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{program.provider}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Euro className="h-4 w-4" />
                    <span>{program.amount.min.toLocaleString()} - {program.amount.max.toLocaleString()} €</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{program.processingTime}</span>
                  </span>
                </div>
                <div className="flex space-x-3 mb-4">
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    {program.type}
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                    {program.category}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-lg text-gray-700 mb-6">
              {program.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href={`/antrag/start?programId=${program.id}`}
                className="btn-primary inline-flex items-center justify-center space-x-2"
              >
                <FileText className="h-5 w-5" />
                <span>Jetzt beantragen</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a 
                href={`tel:${program.contact.phone}`}
                className="btn-secondary inline-flex items-center justify-center space-x-2"
              >
                <Phone className="h-5 w-5" />
                <span>Beratung anfordern</span>
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Detailed Description */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Programmdetails
              </h2>
              <div className="prose prose-gray max-w-none">
                {program.detailedDescription.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-gray-700 mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Target Audience */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Zielgruppe
              </h2>
              <ul className="space-y-2">
                {program.targetAudience.map((audience, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{audience}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Voraussetzungen
              </h2>
              <ul className="space-y-2">
                {program.requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Funding Details */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Förderkonditionen
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Fördersatz</h3>
                  <p className="text-gray-700">{program.fundingDetails.fundingRate} der zuwendungsfähigen Ausgaben</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Eigenanteil</h3>
                  <p className="text-gray-700">Mindestens {program.fundingDetails.ownContribution}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Mindestbetrag</h3>
                  <p className="text-gray-700">{program.fundingDetails.minAmount.toLocaleString()} €</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Höchstbetrag</h3>
                  <p className="text-gray-700">{program.fundingDetails.maxAmount.toLocaleString()} €</p>
                </div>
              </div>
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  {program.fundingDetails.additionalInfo}
                </p>
              </div>
            </div>

            {/* Eligible Costs */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Förderfähige Ausgaben
              </h2>
              <ul className="space-y-2">
                {program.eligibleCosts.map((cost, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{cost}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Process */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Antragsverfahren
              </h2>
              <div className="space-y-4">
                {program.process.map((step, index) => (
                  <div key={step.step} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                      {step.step}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {step.title}
                      </h3>
                      <p className="text-gray-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Schnellzugriff
              </h3>
              <div className="space-y-3">
                <Link 
                  href={`/antrag/start?programId=${program.id}`}
                  className="w-full btn-primary inline-flex items-center justify-center space-x-2"
                >
                  <FileText className="h-4 w-4" />
                  <span>Antrag stellen</span>
                </Link>
                <Link 
                  href="/portal"
                  className="w-full btn-secondary inline-flex items-center justify-center space-x-2"
                >
                  <Users className="h-4 w-4" />
                  <span>Zum Kundenportal</span>
                </Link>
              </div>
            </div>

            {/* Required Documents */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Erforderliche Unterlagen
              </h3>
              <ul className="space-y-2 text-sm">
                {program.documents.map((doc, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <FileText className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Kontakt
              </h3>
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-gray-900">{program.contact.department}</h4>
                  <p className="text-gray-600">{program.contact.name}</p>
                </div>
                
                <div className="space-y-2">
                  <a 
                    href={`tel:${program.contact.phone}`}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-800"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{program.contact.phone}</span>
                  </a>
                  
                  <a 
                    href={`mailto:${program.contact.email}`}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-800"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{program.contact.email}</span>
                  </a>
                  
                  <div className="flex items-start space-x-2 text-gray-600">
                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>{program.contact.address}</span>
                  </div>
                </div>
                
                <div className="pt-2 border-t">
                  <p className="text-sm text-gray-600">
                    <strong>Sprechzeiten:</strong><br />
                    {program.contact.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Program Info */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">
                Hinweis
              </h3>
              <p className="text-sm text-blue-800">
                Stellen Sie Ihren Antrag vor Beginn der Weiterbildungsmaßnahme. 
                Nachträglich eingereichte Anträge können nicht bewilligt werden.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}