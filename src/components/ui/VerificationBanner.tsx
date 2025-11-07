'use client'

import { Shield, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { VerificationStatus } from '@/types/user'

interface VerificationBannerProps {
  programId?: string
}

export function VerificationBanner({ programId }: VerificationBannerProps) {
  const { state } = useAuth()

  // Don't show banner if user is not authenticated or already verified
  if (!state.user || state.user.verificationStatus === 'verified') {
    return null
  }

  const isUnverified = state.user.verificationStatus === 'unverified'

  return (
    <div
      className={`mb-6 rounded-2xl border-2 shadow-lg ${
        isUnverified
          ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200'
          : 'bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200'
      }`}
    >
      <div className="p-6">
        <div className="flex items-start space-x-4">
          <div
            className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
              isUnverified
                ? 'bg-amber-100 text-amber-600'
                : 'bg-blue-100 text-blue-600'
            }`}
          >
            {isUnverified ? (
              <AlertCircle className="h-6 w-6" />
            ) : (
              <Shield className="h-6 w-6" />
            )}
          </div>
          <div className="flex-1">
            <h3
              className={`text-lg font-bold mb-2 ${
                isUnverified ? 'text-amber-900' : 'text-blue-900'
              }`}
            >
              {isUnverified
                ? 'Konto verifizieren für vollen Zugriff'
                : 'Willkommen! Verifizieren Sie Ihr Konto'}
            </h3>
            <p
              className={`text-sm mb-4 ${
                isUnverified ? 'text-amber-800' : 'text-blue-800'
              }`}
            >
              {isUnverified
                ? 'Um Dokumente hochladen und Anträge einreichen zu können, müssen Sie Ihre Identität über BundID verifizieren.'
                : 'Sie können bereits Formulare ansehen und ausfüllen. Für die vollständige Nutzung inklusive Upload und Einreichung verifizieren Sie sich bitte über BundID.'}
            </p>

            {/* Current permissions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
              <div className="flex items-center space-x-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                <span className="text-slate-700">Formulare ansehen</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                <span className="text-slate-700">Entwürfe speichern</span>
              </div>
              <div className="flex items-center space-x-2 text-sm opacity-50">
                <AlertCircle className="h-4 w-4 text-amber-600 flex-shrink-0" />
                <span className="text-slate-600">Dokumente hochladen</span>
              </div>
            </div>

            <Link
              href={`/portal/verify/bundid${programId ? `?programId=${programId}` : ''}`}
              className={`inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg hover:scale-105 ${
                isUnverified
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
                  : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
              }`}
            >
              <Shield className="h-5 w-5" />
              <span>Jetzt mit BundID verifizieren</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
