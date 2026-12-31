import { Button } from '../base/actions/Button'
import { useRequest } from '../hooks/useRequest'
import { useToggle, useValue } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import type {
  Action,
  Choices,
  Command,
  CommandButton,
  CopyProps,
  FeedProps,
  NoticeProps,
  NpsScaleProps,
  ScoreProps,
} from './types'
import { copyText, useConfirm } from './useActions'

export function Toggle({ label, disabled, icon, variant, ...props }: Action) {
  const [pressed, toggle] = useToggle(props, false)
  return (
    <Button aria-pressed={pressed} disabled={disabled} icon={icon} variant={variant} onClick={toggle}>
      {label}
    </Button>
  )
}

export function Confirm(props: Action) {
  const { label, disabled, icon } = props
  const { confirmed, change, asking, ask, confirm } = useConfirm(props)
  const { translate: t } = useLocale()
  return (
    <div className="ns-row">
      <strong>{label}</strong>
      {confirmed ? (
        <Button disabled={disabled} onClick={() => change(false)}>
          {t('Undo')}
        </Button>
      ) : asking ? (
        <>
          <Button disabled={disabled} onClick={confirm}>
            {t('Confirm')}
          </Button>
          <Button variant="secondary" onClick={() => ask(false)}>
            {t('Cancel')}
          </Button>
        </>
      ) : (
        <Button icon={icon} disabled={disabled} onClick={() => ask(true)}>
          {label}
        </Button>
      )}
    </div>
  )
}

export function Run({ label, onRun, disabled }: Command) {
  const { translate: t } = useLocale()
  const { submit, status, cancel } = useRequest<void>((_, signal) => onRun(signal))
  return (
    <div className="ns-row">
      <Button disabled={disabled} loading={status === 'pending'} onClick={() => void submit()}>
        {label}
      </Button>
      {status === 'pending' && (
        <Button variant="secondary" onClick={cancel}>
          {t('Cancel')}
        </Button>
      )}
      {status === 'error' && <span role="alert">{t('Failed. Try again.')}</span>}
      {status === 'success' && <span role="status">{t('Done')}</span>}
    </div>
  )
}

export function Copy({ label, text, onCopy }: CopyProps) {
  return (
    <div className="ns-row">
      <code>{text}</code>
      <Run label={label} onRun={() => copyText(text, onCopy)} />
    </div>
  )
}

export function Commands({ label, options, disabled, onChange }: Choices) {
  return (
    <div className="ns-row" role="group" aria-label={label}>
      {options.map((option) => (
        <Button key={option} disabled={disabled} variant="ghost" onClick={() => onChange?.(option)}>
          {option}
        </Button>
      ))}
    </div>
  )
}

export function Feed({ label, options, disabled, onChange, defaultValue, value }: FeedProps) {
  const [count, change] = useValue({ value, defaultValue, onChange }, 1)
  return (
    <div className="ns-stack">
      <ul>
        {options.slice(0, count).map((text, i) => (
          <li key={i}>{text}</li>
        ))}
      </ul>
      <Button disabled={disabled || count >= options.length} onClick={() => change(count + 1)}>
        {label}
      </Button>
    </div>
  )
}

export function Notice({ label, children, ...props }: NoticeProps) {
  const [shown, toggle] = useToggle(props, true)
  const { translate: t } = useLocale()
  return (
    <div className="ns-row">
      {shown && (
        <div role="status">
          {label} {children}
        </div>
      )}
      <Button variant="ghost" disabled={props.disabled} onClick={toggle}>
        {t(shown ? 'Dismiss' : 'Undo')}
      </Button>
    </div>
  )
}

export function Score({ label, min = 1, max = 5, ...props }: ScoreProps) {
  const [rating, change] = useValue(props, min - 1)
  return (
    <fieldset className="ns-panel">
      <legend>{label}</legend>
      <div className="ns-row">
        {Array.from({ length: Math.min(101, Math.max(0, max - min + 1)) }, (_, i) => (
          <Button
            variant="secondary"
            key={i}
            aria-pressed={min + i === rating}
            onClick={() => change(min + i)}
          >
            {min + i}
          </Button>
        ))}
      </div>
    </fieldset>
  )
}

export function NpsScale(props: NpsScaleProps) {
  return <Score {...props} min={0} max={10} />
}

export function TextButton({ label, ...props }: CommandButton) {
  return (
    <Button variant="ghost" {...props}>
      {label}
    </Button>
  )
}

export function FloatingAction({ label, style, ...props }: CommandButton) {
  return (
    <Button {...props} style={{ borderRadius: '100rem', boxShadow: '0 4px 12px rgb(0 0 0 / 20%)', ...style }}>
      {label}
    </Button>
  )
}
