import React from 'react'
import { AlertCircle } from 'lucide-react'

interface FormFieldProps {
  label: string
  required?: boolean
  error?: string
  hint?: string
  children: React.ReactNode
  className?: string
}

export function FormField({
  label,
  required = false,
  error,
  hint,
  children,
  className = ''
}: FormFieldProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <label className="block text-sm font-semibold text-slate-700">
        {label}
        {required && <span className="text-red-500 ml-1 font-bold">*</span>}
      </label>
      {children}
      {hint && !error && (
        <p className="text-sm text-slate-500 leading-relaxed">{hint}</p>
      )}
      {error && (
        <div className="flex items-start space-x-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
          <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
          <span className="font-medium">{error}</span>
        </div>
      )}
    </div>
  )
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ error, className = '', ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`
          w-full px-4 py-3 text-sm bg-white border rounded-xl transition-all duration-200
          placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20
          ${error
            ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20 bg-red-50/30'
            : 'border-slate-200 hover:border-slate-300 focus:border-primary'
          }
          ${className}
        `}
        {...props}
      />
    )
  }
)

Input.displayName = 'Input'

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean
  options: Array<{ value: string; label: string }>
  placeholder?: string
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ error, options, placeholder, className = '', ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={`
          w-full px-4 py-3 text-sm bg-white border rounded-xl transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-primary/20
          ${error
            ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20 bg-red-50/30'
            : 'border-slate-200 hover:border-slate-300 focus:border-primary'
          }
          ${className}
        `}
        {...props}
      >
        {placeholder && <option value="" className="text-slate-400">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    )
  }
)

Select.displayName = 'Select'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ error, className = '', ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={`
          w-full px-4 py-3 text-sm bg-white border rounded-xl transition-all duration-200 min-h-[120px] resize-y
          placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20
          ${error
            ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20 bg-red-50/30'
            : 'border-slate-200 hover:border-slate-300 focus:border-primary'
          }
          ${className}
        `}
        {...props}
      />
    )
  }
)

Textarea.displayName = 'Textarea'

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: boolean
}

export function Checkbox({ label, error, className = '', id, ...props }: CheckboxProps) {
  const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`

  return (
    <div className="flex items-start space-x-4 p-4 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 transition-all duration-200 group">
      <input
        type="checkbox"
        id={checkboxId}
        className={`
          w-5 h-5 rounded-md border-2 text-primary focus:ring-2 focus:ring-primary/20 focus:ring-offset-0
          transition-all duration-200 cursor-pointer mt-0.5
          ${error
            ? 'border-red-300 focus:ring-red-500/20'
            : 'border-slate-300 group-hover:border-primary/50'
          }
          ${className}
        `}
        {...props}
      />
      <label className="text-sm text-slate-700 cursor-pointer leading-relaxed font-medium group-hover:text-slate-900 transition-colors" htmlFor={checkboxId}>
        {label}
      </label>
    </div>
  )
}

interface RadioGroupProps {
  name: string
  options: Array<{ value: string; label: string; description?: string }>
  value?: string
  onChange: (value: string) => void
  error?: boolean
}

export function RadioGroup({ name, options, value, onChange, error }: RadioGroupProps) {
  return (
    <div className="space-y-3">
      {options.map((option) => (
        <div key={option.value} className="flex items-start space-x-3">
          <input
            type="radio"
            id={`${name}-${option.value}`}
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={(e) => onChange(e.target.value)}
            className={`form-radio mt-1 ${error ? 'border-red-300 focus:ring-red-500' : ''}`}
          />
          <div className="flex-1">
            <label 
              htmlFor={`${name}-${option.value}`}
              className="text-sm font-medium text-gray-700 cursor-pointer"
            >
              {option.label}
            </label>
            {option.description && (
              <p className="text-sm text-gray-500">{option.description}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export function FormSection({
  title,
  description,
  children,
  className = ''
}: {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`bg-white rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden ${className}`}>
      <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-8 py-6">
        <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center">
          <div className="w-1.5 h-6 bg-gradient-to-b from-primary to-accent rounded-full mr-3"></div>
          {title}
        </h3>
        {description && (
          <p className="text-slate-600 leading-relaxed ml-6">{description}</p>
        )}
      </div>
      <div className="px-8 py-8 space-y-6">
        {children}
      </div>
    </div>
  )
}