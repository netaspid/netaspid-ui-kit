import { useLocale } from '../../locale/useLocale'
import { IconButton } from '../actions/IconButton'
import { Field } from './Field'
import type { NumberInputProps } from './types'
import { useNumberInput } from './useFields'

/** Adjust a numeric value in steps. */
export function NumberInput(props: NumberInputProps) {
  const { label, hint, error, disabled, name } = props
  const { inputId, number, draft, inputRef, min, max, step, increase, decrease, edit, finish } =
    useNumberInput(props)
  const { translate: t } = useLocale()
  return (
    <Field label={label} hint={hint} error={error} id={inputId}>
      <div className="ns-number">
        <IconButton
          icon="minus"
          aria-label={t('Decrease')}
          disabled={disabled || number <= min}
          onClick={decrease}
        />
        <input
          className="ns-input"
          ref={inputRef}
          name={name}
          id={inputId}
          type="number"
          value={draft ?? number}
          min={min}
          max={Number.isFinite(max) ? max : undefined}
          step={step}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={hint || error ? inputId + '-hint' : undefined}
          onChange={edit}
          onBlur={finish}
        />
        <IconButton
          icon="plus"
          aria-label={t('Increase')}
          disabled={disabled || number >= max}
          onClick={increase}
        />
      </div>
    </Field>
  )
}
