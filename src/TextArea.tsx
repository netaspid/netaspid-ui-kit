import { useId, useState, type ComponentPropsWithRef } from 'react'
import { Field, type FieldProps } from './Field'
/** Props for TextArea. */
export interface TextAreaProps extends ComponentPropsWithRef<'textarea'>, Pick<FieldProps, 'label' | 'error'> {}
/** Enter multiline text. */
export function TextArea({ label, id, error, maxLength, className = '', onChange, ...props }: TextAreaProps) {
  const generated = useId()
  const inputId = id ?? generated
  const [length, setLength] = useState(String(props.defaultValue ?? '').length)
  const count = props.value === undefined ? length : String(props.value).length
  const hint = maxLength === undefined ? undefined : `${count} / ${maxLength}`
  return (
    <Field label={label} id={inputId} error={error} hint={hint}>
      <textarea {...props} id={inputId} maxLength={maxLength} className={`ns-input ${className}`.trim()}
        aria-invalid={Boolean(error)} aria-describedby={hint || error ? inputId + '-hint' : undefined}
        onChange={event => {
          setLength(event.target.value.length)
          onChange?.(event)
        }} />
    </Field>
  )
}
