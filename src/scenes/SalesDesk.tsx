import { Button } from '../base/actions/Button'
import { Input } from '../base/fields/Input'
import { HistoryButtons } from '../controls/HistoryButtons'
import { Options } from '../domain/Selection'
import { useLocale } from '../locale/useLocale'
import type { SalesDeskProps } from './types'
import { useSalesDesk } from './useSalesDesk'

export function SalesDesk(props: SalesDeskProps) {
  const { stages } = props
  const { h, deal, draft, set, current, pick, editContact, editNext, editStage, save } = useSalesDesk(props)
  const { translate: t, locale } = useLocale()
  if (!deal) return <span role="status">{t('No records')}</span>
  return (
    <section className="ns-panel">
      <div className="ns-row">
        {h.present.map((item) => (
          <Button key={item.id} onClick={() => pick(item)}>
            {item.name}
          </Button>
        ))}
      </div>
      <h3>
        {deal.name} · {deal.amount.toLocaleString(locale)}
      </h3>
      <Input label={t('Contact')} value={current.contact} onChange={editContact} />
      <Input label={t('Next action')} value={current.next} onChange={editNext} />
      <Options items={stages} label={t('Stage')} value={current.stage} onChange={editStage} />
      <ol>
        {deal.events.map((event, i) => (
          <li key={i}>{event}</li>
        ))}
      </ol>
      <div className="ns-row">
        <Button disabled={!draft} onClick={save}>
          {t('Save')}
        </Button>
        <Button disabled={!draft} onClick={() => set(undefined)}>
          {t('Cancel')}
        </Button>
        <HistoryButtons history={h} disabled={!!draft} />
      </div>
    </section>
  )
}
