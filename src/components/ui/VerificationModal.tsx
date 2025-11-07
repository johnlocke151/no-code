'use client'

import { Shield, X, ArrowRight, Lock } from 'lucide-react'
import Link from 'next/link'

interface VerificationModalProps {
  isOpen: boolean
  onClose: () => void
  action: 'upload' | 'submit'
  programId?: string
}

export function VerificationModal({
  isOpen,
  onClose,
  action,
  programId,
}: VerificationModalProps) {
  if (!isOpen) return null

  const actionText = action === 'upload' ? 'Dokumente hochladen' : 'Antrag einreichen'
  const actionDescription =
    action === 'upload'
      ? 'Das Hochladen von Dokumenten ist nur für verifizierte Nutzer möglich.'
      : 'Das Einreichen von Anträgen ist nur für verifizierte Nutzer möglich.'

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mb-4">
            <Lock className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Verifizierung erforderlich</h2>
          <p className="text-white/90 text-sm">
            Um diese Aktion auszuführen, müssen Sie Ihr Konto verifizieren
          </p>
        </div>

        {/* Body */}
        <div className="p-8">
          <div className="mb-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">{actionText}</h3>
                <p className="text-sm text-slate-600">{actionDescription}</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
            <h4 className="font-semibold text-blue-900 mb-3 text-sm">
              Warum ist eine Verifizierung notwendig?
            </h4>
            <ul className="space-y-2 text-sm text-blue-800">
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>
                  Schutz vor Identitätsdiebstahl und Betrug
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>
                  Einhaltung gesetzlicher Vorgaben für Förderanträge
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>
                  Sicherstellung der Antragsberechtigung
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-6">
            <h4 className="font-semibold text-emerald-900 mb-3 text-sm">
              Nach der Verifizierung können Sie:
            </h4>
            <ul className="space-y-2 text-sm text-emerald-800">
              <li className="flex items-start space-x-2">
                <span className="text-emerald-600">✓</span>
                <span>Dokumente hochladen und verwalten</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-emerald-600">✓</span>
                <span>Förderanträge vollständig einreichen</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-emerald-600">✓</span>
                <span>Status Ihrer Anträge in Echtzeit verfolgen</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-emerald-600">✓</span>
                <span>Mit der Behörde sicher kommunizieren</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <Link
              href={`/portal/verify/bundid${programId ? `?programId=${programId}` : ''}`}
              className="block w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-4 rounded-xl font-bold text-center hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              <div className="flex items-center justify-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Jetzt mit BundID verifizieren</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
            <button
              onClick={onClose}
              className="block w-full bg-slate-100 border-2 border-slate-300 text-slate-700 px-6 py-3 rounded-xl font-semibold text-center hover:bg-slate-200 transition-all duration-200"
            >
              Später verifizieren
            </button>
          </div>

          <p className="text-xs text-slate-500 text-center mt-4">
            Die Verifizierung dauert nur wenige Minuten und ist kostenlos
          </p>
        </div>
      </div>
    </div>
  )
}
