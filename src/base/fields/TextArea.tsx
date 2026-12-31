import { Field } from './Field'
import type { TextAreaProps } from './types'
import { useTextArea } from './useFields'

/** Enter multiline text. */
export function TextArea(options: TextAreaProps) {
  const { label, error, maxLength, className = '', ...props } = options
  const { inputId, inputRef, hint, handleChange } = useTextArea(options)
  return (
    <Field label={label} id={inputId} error={error} hint={hint}>
      <textarea
        {...props}
        ref={inputRef}
        id={inputId}
        maxLength={maxLength}
        className={`ns-input ${className}`.trim()}
        aria-invalid={Boolean(error)}
        aria-describedby={
          [props['aria-describedby'], (hint || error) && inputId + '-hint'].filter(Boolean).join(' ') ||
          undefined
        }
        onChange={handleChange}
      />
    </Field>
  )
}
