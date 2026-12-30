import { useId, type ReactNode } from 'react'

export interface FieldProps {
  label: string
  hint?: ReactNode
  error?: ReactNode
  id?: string
  children?: ReactNode
}

export function Field({ label, hint, error, id, children }: FieldProps) {
  const generated = useId()
  const inputId = id ?? generated
  const message = error || hint
  return (
    <div className="ns-field">
      <label htmlFor={inputId}>{label}</label>
      {children ?? <input id={inputId} className="ns-input" aria-invalid={Boolean(error)}
        aria-describedby={message ? inputId + '-hint' : undefined} />}
      {message && <small id={inputId + '-hint'} role={error ? 'alert' : undefined}>{message}</small>}
    </div>
  )
}
