import { useLocale } from './LocaleProvider'
import { useId, useState } from 'react'
import { Field, type FieldProps } from './Field'
import { IconButton } from './IconButton'

/** Props for NumberInput. */
export interface NumberInputProps extends Omit<FieldProps, 'children'> {
  /** Minimum value. Defaults to zero. */
  min?: number
  /** Upper bound. Defaults to Infinity. */
  max?: number
  /** Increment for each step. Defaults to one. */
  step?: number
  /** Current controlled value. */
  value?: number
  /** Initial value for uncontrolled use. */
  defaultValue?: number
  /** Disable user interaction. */
  disabled?: boolean
  /** Called with the new value after a user edit. */
  onChange?: (value: number) => void
}

/** Adjust a numeric value in steps. */
export function NumberInput({ label, hint, error, id, min = 0, max = Infinity, step = 1,
  value, defaultValue = min, disabled, onChange }: NumberInputProps) {
  const { translate: t } = useLocale()
  const generated = useId()
  const inputId = id ?? generated
  const [current, setCurrent] = useState(defaultValue)
  const [draft, setDraft] = useState<string>()
  const number = value ?? current

  function update(next: number) {
    setDraft(undefined)
    const result = Math.max(min, Math.min(max, next))
    if (result === number) return
    if (value === undefined) setCurrent(result)
    onChange?.(result)
  }

  return (
    <Field label={label} hint={hint} error={error} id={inputId}>
      <div className="ns-number">
        <IconButton icon="minus" aria-label={t('Decrease')} disabled={disabled || number <= min}
          onClick={() => update(number - step)} />
        <input className="ns-input" id={inputId} type="number" value={draft ?? number} min={min}
          max={Number.isFinite(max) ? max : undefined} step={step} disabled={disabled}
          aria-invalid={Boolean(error)} aria-describedby={hint || error ? inputId + '-hint' : undefined}
          onChange={event => {
            const next = event.target.valueAsNumber
            if (Number.isFinite(next) && next >= min && next <= max) update(next)
            else setDraft(event.target.value)
          }}
          onBlur={() => update(draft ? Number(draft) : number)} />
        <IconButton icon="plus" aria-label={t('Increase')} disabled={disabled || number >= max}
          onClick={() => update(number + step)} />
      </div>
    </Field>
  )
}
