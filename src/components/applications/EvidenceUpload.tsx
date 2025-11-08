'use client'

import { useState, useRef } from 'react'
import { Upload, X, FileText, AlertCircle, CheckCircle, Camera } from 'lucide-react'
import { uploadFile } from '@/lib/api/draftsService'
import { EvidenceStatus } from '@/types/application-draft'

interface EvidenceUploadProps {
  type: 'companyPoA' | 'thirdPersonId'
  existing?: {
    status: EvidenceStatus
    fileId?: string
    fileIdFront?: string
    fileIdBack?: string
    fileName?: string
    fileNameFront?: string
    fileNameBack?: string
  }
  onUpload: (fileIds: { fileId?: string; fileIdFront?: string; fileIdBack?: string }) => void
  onRemove: () => void
}

export function EvidenceUpload({ type, existing, onUpload, onRemove }: EvidenceUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const fileInputFrontRef = useRef<HTMLInputElement>(null)
  const fileInputBackRef = useRef<HTMLInputElement>(null)

  const isIdUpload = type === 'thirdPersonId'
  const title = isIdUpload ? 'Ausweisdokument' : 'Vollmacht'
  const acceptedFormats = 'application/pdf, image/jpeg, image/png, image/jpg'

  const handleFileSelect = async (file: File, side?: 'front' | 'back') => {
    if (!file) return

    // Validate file type
    const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png']
    if (!validTypes.includes(file.type)) {
      setError('Nur PDF, JPG und PNG Dateien sind erlaubt')
      return
    }

    // Validate file size (10 MB max)
    if (file.size > 10 * 1024 * 1024) {
      setError('Datei ist zu groß. Maximal 10 MB erlaubt.')
      return
    }

    setIsUploading(true)
    setError(null)

    try {
      const result = await uploadFile(file)

      if (isIdUpload && side) {
        // ID upload with front/back
        const currentFront = side === 'front' ? result.fileId : existing?.fileIdFront
        const currentBack = side === 'back' ? result.fileId : existing?.fileIdBack

        onUpload({
          fileIdFront: currentFront,
          fileIdBack: currentBack
        })
      } else {
        // Single file upload (PoA)
        onUpload({ fileId: result.fileId })
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload fehlgeschlagen')
    } finally {
      setIsUploading(false)
    }
  }

  const renderStatusBadge = (status: EvidenceStatus) => {
    switch (status) {
      case 'verified':
        return (
          <div className="flex items-center space-x-1 text-green-600">
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Verifiziert</span>
          </div>
        )
      case 'ai_plausible':
        return (
          <div className="flex items-center space-x-1 text-yellow-600">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Wird geprüft</span>
          </div>
        )
      default:
        return null
    }
  }

  if (isIdUpload) {
    // ID Upload (Front and Back)
    return (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {title}
          </label>
          <p className="text-sm text-gray-500 mb-4">
            Bitte laden Sie beide Seiten des Ausweisdokuments hoch
          </p>
        </div>

        {/* Front Side */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Vorderseite</span>
            {existing?.fileIdFront && existing.status && renderStatusBadge(existing.status)}
          </div>

          {existing?.fileIdFront ? (
            <div className="flex items-center justify-between bg-gray-50 rounded p-3">
              <div className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-700">{existing.fileNameFront || 'Vorderseite.pdf'}</span>
              </div>
              <button
                onClick={() => {
                  onRemove()
                  if (fileInputFrontRef.current) fileInputFrontRef.current.value = ''
                }}
                className="text-red-600 hover:text-red-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <label className="block cursor-pointer">
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 hover:text-gray-800">
                <Camera className="w-5 h-5" />
                <span>Foto aufnehmen oder hochladen</span>
              </div>
              <input
                ref={fileInputFrontRef}
                type="file"
                accept={acceptedFormats}
                capture="environment"
                onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0], 'front')}
                className="hidden"
                disabled={isUploading}
              />
            </label>
          )}
        </div>

        {/* Back Side */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Rückseite</span>
            {existing?.fileIdBack && existing.status && renderStatusBadge(existing.status)}
          </div>

          {existing?.fileIdBack ? (
            <div className="flex items-center justify-between bg-gray-50 rounded p-3">
              <div className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-700">{existing.fileNameBack || 'Rückseite.pdf'}</span>
              </div>
              <button
                onClick={() => {
                  onRemove()
                  if (fileInputBackRef.current) fileInputBackRef.current.value = ''
                }}
                className="text-red-600 hover:text-red-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <label className="block cursor-pointer">
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 hover:text-gray-800">
                <Camera className="w-5 h-5" />
                <span>Foto aufnehmen oder hochladen</span>
              </div>
              <input
                ref={fileInputBackRef}
                type="file"
                accept={acceptedFormats}
                capture="environment"
                onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0], 'back')}
                className="hidden"
                disabled={isUploading}
              />
            </label>
          )}
        </div>

        {error && (
          <div className="text-sm text-red-600 flex items-center space-x-1">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        {isUploading && (
          <div className="text-sm text-gray-600 flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
            <span>Wird hochgeladen...</span>
          </div>
        )}

        <p className="text-xs text-gray-500 mt-2">
          Sie können fortfahren, auch wenn Sie kein Dokument hochladen. Die Einreichung wird dann als vorläufig markiert.
        </p>
      </div>
    )
  }

  // Power of Attorney Upload (Single File)
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {title}
        </label>
        <p className="text-sm text-gray-500 mb-4">
          Laden Sie die Vollmacht als PDF, JPG oder PNG hoch (max. 10 MB)
        </p>
      </div>

      {existing?.fileId ? (
        <div className="border-2 border-gray-300 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            {existing.status && renderStatusBadge(existing.status)}
          </div>
          <div className="flex items-center justify-between bg-gray-50 rounded p-3">
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-gray-400" />
              <span className="text-sm text-gray-700">{existing.fileName || 'Vollmacht.pdf'}</span>
            </div>
            <button
              onClick={() => {
                onRemove()
                if (fileInputRef.current) fileInputRef.current.value = ''
              }}
              className="text-red-600 hover:text-red-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-gray-400 transition-colors">
          <label className="block cursor-pointer">
            <div className="flex flex-col items-center space-y-2">
              <Upload className="w-8 h-8 text-gray-400" />
              <span className="text-sm text-gray-600">Datei hochladen oder Foto aufnehmen</span>
              <span className="text-xs text-gray-500">PDF, JPG, PNG • Max. 10 MB</span>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept={acceptedFormats}
              capture="environment"
              onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
              className="hidden"
              disabled={isUploading}
            />
          </label>
        </div>
      )}

      {error && (
        <div className="text-sm text-red-600 flex items-center space-x-1">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}

      {isUploading && (
        <div className="text-sm text-gray-600 flex items-center space-x-2">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
          <span>Wird hochgeladen...</span>
        </div>
      )}

      <p className="text-xs text-gray-500">
        Sie können fortfahren, auch wenn Sie keine Vollmacht hochladen. Die Einreichung wird dann als vorläufig markiert.
      </p>
    </div>
  )
}
