import { Button } from '../base/actions/Button'
import { Input } from '../base/fields/Input'
import { useLocale } from '../locale/useLocale'
import type { TerminalProps } from './types'
import { useTerminal } from './useTerminal'

export function Terminal(props: TerminalProps) {
  const { label } = props
  const { text, set, entries, append, cancel, status, run } = useTerminal(props)
  const { translate: t } = useLocale()
  return (
    <form className="ns-panel" onSubmit={run}>
      <pre role="log">{entries.join('\n')}</pre>
      <Input
        label={label}
        required
        value={text}
        disabled={status === 'pending'}
        onChange={(event) => set(event.target.value)}
      />
      <div className="ns-row">
        <Button loading={status === 'pending'} type="submit">
          {t(status === 'error' ? 'Retry' : 'Run')}
        </Button>
        {status === 'pending' && <Button onClick={cancel}>{t('Cancel')}</Button>}
        <Button variant="secondary" onClick={() => append([])}>
          {t('Clear')}
        </Button>
      </div>
      {status === 'error' && <span role="alert">{t('Command failed')}</span>}
    </form>
  )
}
