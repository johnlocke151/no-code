'use client'

import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Euro, Clock, Users, CheckCircle, Phone, Mail } from 'lucide-react'
import { MOCK_FUNDING_PROGRAMS } from '@/lib/mockData'

export default function ProgrammeDetailPage() {
  const params = useParams()
  const router = useRouter()
  const programId = params.id as string

  // Find the programme in mock data
  const program = MOCK_FUNDING_PROGRAMS.find(p => p.id === programId)

  // If programme not found, show 404-style message
  if (!program) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Programm nicht gefunden</h1>
          <p className="text-lg text-gray-600 mb-8">
            Das gewünschte Förderprogramm konnte nicht gefunden werden.
          </p>
          <Link
            href="/fordersuche"
            className="inline-flex items-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Zurück zur Fördersuche</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/fordersuche"
              className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Zurück zur Fördersuche</span>
            </Link>
            <Link
              href="/portal"
              className="bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-lg hover:shadow-md transition-all duration-200 text-sm font-semibold"
            >
              Zum Kundenportal
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="max-w-5xl mx-auto">
          {/* Program Header */}
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 mb-8 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-8 border-b border-slate-200">
              <h1 className="text-4xl font-bold text-slate-900 mb-4">
                {program.name}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 mb-6">
                <span className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span className="font-medium">{program.provider}</span>
                </span>
                <span className="flex items-center space-x-2">
                  <Euro className="h-4 w-4" />
                  <span className="font-bold text-slate-900">
                    {program.amount.min.toLocaleString('de-DE')} - {program.amount.max.toLocaleString('de-DE')} €
                  </span>
                </span>
                <span className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>{program.processingTime}</span>
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className={`px-4 py-2 rounded-xl text-sm font-semibold shadow-sm ${
                  program.type === 'ZUSCHUSS' ? 'bg-emerald-100 text-emerald-800' :
                  program.type === 'DARLEHEN' ? 'bg-blue-100 text-blue-800' :
                  'bg-purple-100 text-purple-800'
                }`}>
                  {program.type}
                </span>
                <span className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 text-slate-700">
                  {program.category}
                </span>
              </div>
            </div>

            <div className="p-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                {program.description}
              </p>
            </div>
          </div>

          {/* Zielgruppe */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center space-x-3">
              <Users className="h-6 w-6 text-primary" />
              <span>Zielgruppe</span>
            </h2>
            <ul className="space-y-3">
              {program.targetAudience.map((audience, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">{audience}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Fördervoraussetzungen */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Fördervoraussetzungen
            </h2>
            <ul className="space-y-3">
              {program.requirements.map((req, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Erforderliche Unterlagen */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Erforderliche Unterlagen
            </h2>
            <ul className="space-y-3">
              {program.documents.map((doc, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Kontakt & Beratung
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-semibold text-slate-700 mb-1">Telefon</p>
                  <a
                    href={`tel:${program.contactInfo.phone}`}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    {program.contactInfo.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-semibold text-slate-700 mb-1">E-Mail</p>
                  <a
                    href={`mailto:${program.contactInfo.email}`}
                    className="text-blue-600 hover:text-blue-700 font-medium break-all"
                  >
                    {program.contactInfo.email}
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-6 p-4 bg-white/60 rounded-xl">
              <p className="text-sm text-slate-700">
                <strong>{program.contactInfo.name}</strong>
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href={`/antrag/start?programId=${program.id}`}
              className="flex-1 bg-gradient-to-r from-emerald-500 to-green-500 text-white px-8 py-4 rounded-xl font-bold text-center hover:shadow-xl hover:scale-105 transition-all duration-200"
            >
              Jetzt Antrag stellen
            </Link>
            <Link
              href="/fordersuche"
              className="flex-1 bg-white border-2 border-slate-300 text-slate-700 px-8 py-4 rounded-xl font-semibold text-center hover:bg-slate-50 transition-all duration-200"
            >
              Andere Programme ansehen
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
