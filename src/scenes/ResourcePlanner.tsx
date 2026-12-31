import { Button } from '../base/actions/Button'
import { NumberInput } from '../base/fields/NumberInput'
import { HistoryButtons } from '../controls/HistoryButtons'
import { Options } from '../domain/Selection'
import { useLocale } from '../locale/useLocale'
import type { ResourcePlannerProps } from './types'
import { useResourcePlanner } from './useResourcePlanner'

export function ResourcePlanner(props: ResourcePlannerProps) {
  const { resources, slots } = props
  const { resource, select, start, choose, duration, resize, h, conflict, book, cancel, release } =
    useResourcePlanner(props)
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel">
      <Options label={t('Room')} items={resources} value={resource} onChange={select} />
      <Options
        label={t('Time')}
        items={slots}
        value={slots[start]}
        onChange={(v) => choose(slots.indexOf(v))}
      />
      <NumberInput label={t('Duration')} min={1} max={slots.length} value={duration} onChange={resize} />
      {conflict && <span role="alert">{t('Already booked')}</span>}
      <div className="ns-row">
        <Button
          disabled={!resources.includes(resource) || conflict || duration + start > slots.length}
          onClick={book}
        >
          {t('Book')}
        </Button>
        <Button onClick={cancel}>{t('Cancel')}</Button>
        <HistoryButtons history={h} />
      </div>
      {h.present.map((item) => (
        <div key={item.resource + '-' + item.start} className="ns-row">
          {item.resource} · {slots[item.start]} · {item.duration}
          <Button disabled={item.locked} onClick={() => release(item)}>
            {t('Release')}
          </Button>
        </div>
      ))}
    </section>
  )
}
