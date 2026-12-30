import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'
import { Field, type FieldProps } from './Field'

export interface InputProps extends Omit<ComponentPropsWithRef<'input'>, 'size' | 'children'>,
  Pick<FieldProps, 'label' | 'hint' | 'error'> {
  icon?: ReactNode
  action?: ReactNode
}

export function Input({ label, hint, error, id, icon, action, className = '', ...props }: InputProps) {
  const generated = useId()
  const inputId = id ?? generated
  return (
    <Field label={label} hint={hint} error={error} id={inputId}>
      <div className="ns-input-wrap">
        {icon && <span aria-hidden="true">{icon}</span>}
        <input {...props} id={inputId} className={`ns-input ${className}`.trim()}
          aria-invalid={error ? true : props['aria-invalid']}
          aria-describedby={[props['aria-describedby'], (error || hint) && inputId + '-hint'].filter(Boolean).join(' ') || undefined} />
        {action}
      </div>
    </Field>
  )
}
