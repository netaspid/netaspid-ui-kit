import { Button } from '../base/actions/Button'
import { Input } from '../base/fields/Input'
import { useLocale } from '../locale/useLocale'
import type { AlertConsoleProps } from './types'
import { useAlertConsole } from './useAlertConsole'

export function AlertConsole(props: AlertConsoleProps) {
  const { visible, filter, set, silence, acknowledge, toggleClosed } = useAlertConsole(props)
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel">
      <Input type="search" label={t('Search')} value={filter} onChange={(e) => set(e.target.value)} />
      {visible.map((item) => (
        <article key={item.id} className="ns-row">
          <strong>{item.name}</strong>
          <Input
            label={t('Silence until')}
            type="datetime-local"
            value={item.silencedUntil ?? ''}
            onChange={silence(item)}
          />
          <Button disabled={item.acknowledged} onClick={() => acknowledge(item)}>
            {t('Acknowledge')}
          </Button>
          <Button disabled={!item.acknowledged} onClick={() => toggleClosed(item)}>
            {t(item.closed ? 'Reopen' : 'Close')}
          </Button>
        </article>
      ))}
    </section>
  )
}
