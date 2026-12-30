import { useId, type ReactNode } from 'react'

/** Props for Field. */
export interface FieldProps {
  /** Label for the control. */
  label: string
  /** Help text shown below the control. */
  hint?: ReactNode
  /** Validation message shown in place of the hint. */
  error?: ReactNode
  /** Input identifier used by the label and supporting text. */
  id?: string
  /** Content rendered inside the component. */
  children?: ReactNode
}

/** Associate a label and supporting text with a control. */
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
