import { Button } from '../base/actions/Button'
import { Progress } from '../base/display/Progress'
import { Input } from '../base/fields/Input'
import { useValue } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import type { DigitsProps, PasswordStrengthProps, PinPadProps, TextEntryProps, TextField } from './types'
import { useAddressValidation, useDigits, useTextEntry } from './useTextEntry'

export function TextEntry(props: TextEntryProps) {
  const { type = 'text', pattern, prefix, label, name, required, disabled } = props
  const { value, error, handleBlur, handleChange, clear } = useTextEntry(props)
  const { translate: t } = useLocale()
  return (
    <Input
      label={label}
      value={value}
      type={type}
      pattern={pattern}
      required={required}
      disabled={disabled}
      name={name}
      icon={prefix}
      error={error}
      onChange={handleChange}
      onBlur={handleBlur}
      action={
        value && (
          <Button disabled={disabled} variant="ghost" onClick={clear}>
            {t('Clear')}
          </Button>
        )
      }
    />
  )
}

export function Email(props: TextField) {
  return <TextEntry {...props} type="email" />
}

export function Url(props: TextField) {
  return <TextEntry {...props} type="url" />
}

export function Phone(props: TextField) {
  return <TextEntry {...props} type="tel" pattern="[+]?[0-9 ]{5,20}" />
}

export function AddressIP(props: TextField) {
  const validate = useAddressValidation(props)
  return <TextEntry {...props} validate={validate} />
}

export function PasswordStrength(props: PasswordStrengthProps) {
  const [value, change] = useValue(props, '')
  const { translate: t } = useLocale()
  return (
    <div className="ns-stack">
      <TextEntry {...props} type="password" value={value} onChange={change} />
      <Progress label={t('Strength')} value={props.score(value)} />
    </div>
  )
}

export function Digits(props: DigitsProps) {
  const { value, label, length, keypad, disabled, name, update, paste, append, erase } = useDigits(props)
  const { translate: t } = useLocale()
  return (
    <div className="ns-stack">
      <Input
        label={label}
        name={name}
        disabled={disabled}
        autoComplete="one-time-code"
        inputMode="numeric"
        type={keypad ? 'password' : 'text'}
        pattern={'[0-9]{' + length + '}'}
        maxLength={length}
        value={value}
        onPaste={paste}
        onChange={(e) => update(e.target.value)}
      />
      {keypad && (
        <div className="ns-row">
          {Array.from('1234567890', (key) => (
            <Button key={key} disabled={disabled || value.length >= length} onClick={() => append(key)}>
              {key}
            </Button>
          ))}
          <Button disabled={disabled} onClick={erase}>
            {t('Delete')}
          </Button>
        </div>
      )}
    </div>
  )
}

export function PinPad(props: PinPadProps) {
  return <Digits {...props} keypad />
}
