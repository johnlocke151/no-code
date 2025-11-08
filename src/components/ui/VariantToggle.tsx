'use client'

import { useState } from 'react'
import { useVariant } from '@/contexts/VariantContext'
import { VARIANTS, RegistrationVariant } from '@/types/variant'
import { Settings, X } from 'lucide-react'

export function VariantToggle() {
  const { state, setVariant } = useVariant()
  const [isExpanded, setIsExpanded] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [pendingVariant, setPendingVariant] = useState<RegistrationVariant | null>(null)

  const handleVariantChange = (newVariant: RegistrationVariant) => {
    if (newVariant === state.variant) return

    setPendingVariant(newVariant)
    setShowConfirmation(true)
  }

  const confirmVariantChange = () => {
    if (pendingVariant) {
      setVariant(pendingVariant)
      setPendingVariant(null)
      setShowConfirmation(false)
      setIsExpanded(false)
    }
  }

  const cancelVariantChange = () => {
    setPendingVariant(null)
    setShowConfirmation(false)
  }

  return (
    <>
      {/* Toggle Button - Hidden in production, discreet in dev */}
      <div className="fixed bottom-4 right-4 z-50 opacity-20 hover:opacity-100 transition-opacity">
        {!isExpanded ? (
          <button
            onClick={() => setIsExpanded(true)}
            className="flex items-center justify-center bg-gray-300 text-gray-600 p-1.5 rounded-full shadow-sm hover:bg-gray-400 transition-all duration-200"
            aria-label="Change registration variant"
            title="Dev: Switch variant"
          >
            <Settings className="h-3 w-3" />
          </button>
        ) : (
          <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-6 w-80">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Registration Variant</h3>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-gray-400 hover:text-gray-600"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3">
              {(['A', 'B'] as RegistrationVariant[]).map((variant) => (
                <button
                  key={variant}
                  onClick={() => handleVariantChange(variant)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                    state.variant === variant
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        state.variant === variant
                          ? 'border-blue-500 bg-blue-500'
                          : 'border-gray-300'
                      }`}
                    >
                      {state.variant === variant && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">
                        Option {variant}: {VARIANTS[variant].name}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {VARIANTS[variant].description}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-xs text-amber-800">
                <strong>Note:</strong> Switching variants may change available registration and verification options.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md mx-4">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Switch to Option {pendingVariant}?
            </h3>
            <p className="text-gray-600 mb-6">
              Switching variants may change available actions and registration options. Any unsaved progress may be affected.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={confirmVariantChange}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Confirm Switch
              </button>
              <button
                onClick={cancelVariantChange}
                className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
