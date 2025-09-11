import React, { useCallback, useState } from 'react'
import { Upload, X, FileText, AlertCircle, CheckCircle } from 'lucide-react'

export interface UploadedFile {
  id: string
  name: string
  size: number
  type: string
  uploadDate: string
  category: string
  file?: File
}

interface FileUploadProps {
  onFileUpload: (files: File[], category: string) => void
  onFileRemove: (fileId: string) => void
  category: string
  maxSize?: number
  acceptedTypes?: string[]
  multiple?: boolean
  required?: boolean
  uploadedFiles: UploadedFile[]
  className?: string
}

export function FileUpload({
  onFileUpload,
  onFileRemove,
  category,
  maxSize = 10 * 1024 * 1024, // 10MB
  acceptedTypes = ['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx'],
  multiple = true,
  required = false,
  uploadedFiles,
  className = ''
}: FileUploadProps) {
  const [dragOver, setDragOver] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const validateFile = (file: File): string | null => {
    if (file.size > maxSize) {
      return `Datei zu groß. Maximum: ${formatFileSize(maxSize)}`
    }
    
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase()
    if (!acceptedTypes.includes(fileExtension)) {
      return `Dateityp nicht unterstützt. Erlaubt: ${acceptedTypes.join(', ')}`
    }
    
    return null
  }

  const handleFiles = (files: FileList) => {
    const validFiles: File[] = []
    let errorMessage = ''

    Array.from(files).forEach(file => {
      const error = validateFile(file)
      if (error) {
        errorMessage = error
      } else {
        validFiles.push(file)
      }
    })

    if (errorMessage) {
      setUploadError(errorMessage)
      setTimeout(() => setUploadError(null), 5000)
      return
    }

    if (validFiles.length > 0) {
      setUploadError(null)
      onFileUpload(validFiles, category)
    }
  }

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFiles(files)
    }
  }, [])

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFiles(files)
    }
    // Reset input
    e.target.value = ''
  }

  return (
    <div className={className}>
      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          dragOver
            ? 'border-blue-400 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <Upload className="h-10 w-10 text-gray-400 mx-auto mb-3" />
        <p className="text-gray-600 mb-2">
          <strong>Dateien hierher ziehen</strong> oder klicken zum Auswählen
        </p>
        <p className="text-sm text-gray-500 mb-4">
          Unterstützte Formate: {acceptedTypes.join(', ')} • Max. {formatFileSize(maxSize)}
        </p>
        
        <input
          type="file"
          multiple={multiple}
          accept={acceptedTypes.join(',')}
          onChange={handleFileInput}
          className="hidden"
          id={`file-input-${category}`}
        />
        <label
          htmlFor={`file-input-${category}`}
          className="btn-secondary cursor-pointer inline-flex items-center space-x-2"
        >
          <Upload className="h-4 w-4" />
          <span>Dateien auswählen</span>
        </label>
      </div>

      {/* Error Message */}
      {uploadError && (
        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2">
          <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
          <span className="text-sm text-red-800">{uploadError}</span>
        </div>
      )}

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <div className="mt-4">
          <h4 className="font-medium text-gray-900 mb-3">
            Hochgeladene Dateien ({uploadedFiles.length})
          </h4>
          <div className="space-y-2">
            {uploadedFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border"
              >
                <div className="flex items-center space-x-3">
                  <FileText className="h-5 w-5 text-gray-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{file.name}</p>
                    <p className="text-xs text-gray-500">
                      {formatFileSize(file.size)} • {new Date(file.uploadDate).toLocaleDateString('de-DE')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <button
                    onClick={() => onFileRemove(file.id)}
                    className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                    title="Datei entfernen"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Required Field Indicator */}
      {required && uploadedFiles.length === 0 && (
        <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center space-x-2">
          <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0" />
          <span className="text-sm text-yellow-800">Mindestens eine Datei ist erforderlich</span>
        </div>
      )}
    </div>
  )
}

interface DocumentChecklistProps {
  documents: Array<{
    name: string
    required: boolean
    description?: string
    category: string
    uploaded: boolean
  }>
  className?: string
}

export function DocumentChecklist({ documents, className = '' }: DocumentChecklistProps) {
  return (
    <div className={`bg-white rounded-lg border p-4 ${className}`}>
      <h3 className="font-semibold text-gray-900 mb-4">Erforderliche Dokumente</h3>
      <div className="space-y-3">
        {documents.map((doc, index) => (
          <div key={index} className="flex items-start space-x-3">
            {doc.uploaded ? (
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
            ) : doc.required ? (
              <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            ) : (
              <div className="h-5 w-5 border border-gray-300 rounded mt-0.5 flex-shrink-0" />
            )}
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <span className={`text-sm font-medium ${doc.uploaded ? 'text-green-900' : 'text-gray-900'}`}>
                  {doc.name}
                </span>
                {doc.required && (
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded">
                    Pflicht
                  </span>
                )}
              </div>
              {doc.description && (
                <p className="text-xs text-gray-600 mt-1">{doc.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}