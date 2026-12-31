import { Button } from '../base/actions/Button'
import { Checkbox } from '../base/fields/Checkbox'
import { NumberInput } from '../base/fields/NumberInput'
import { HistoryButtons } from '../controls/HistoryButtons'
import { Options } from '../domain/Selection'
import { useLocale } from '../locale/useLocale'
import type { AllocateProps, MonitorProps, ProcessProps, ReviewProps, Workflow } from './types'
import { useAllocation, useMonitor, useReview, useSchedule, useTransition } from './useWorkflow'

function Process({ model, children }: ProcessProps) {
  const { profile, history, state, record, select } = model
  const { locale, translate: t } = useLocale()
  return (
    <section lang={locale} className="ns-panel">
      <h2>{profile.name}</h2>
      {!record ? (
        <span role="status">{t('No records')}</span>
      ) : (
        <>
          <div className="ns-row">
            {state.records.map((r) => (
              <Button variant="secondary" key={r.id} aria-pressed={record === r} onClick={() => select(r.id)}>
                {r.name}
              </Button>
            ))}
          </div>
          <div className="ns-stack" key={record.id}>
            <strong>
              {record.name} · {record.stage}
            </strong>
            <span>
              {profile.measure} · {record.amount?.toLocaleString(locale)} {profile.unit}
            </span>
            {children}
          </div>
          <div className="ns-row">
            <HistoryButtons history={history} />
          </div>
          <ol aria-live="polite">
            {state.log.map((entry, i) => (
              <li key={i}>{entry}</li>
            ))}
          </ol>
        </>
      )}
    </section>
  )
}

export function Transition(props: Workflow) {
  const { model, next, advance } = useTransition(props)
  return (
    <Process model={model}>
      <Button disabled={!next} onClick={advance}>
        {props.profile.verb} {next}
      </Button>
    </Process>
  )
}

export function Schedule(props: Workflow) {
  const { translate: t } = useLocale()
  const { model, choice, choose, available, canBook, cancel, book, reservation } = useSchedule(props)
  return (
    <Process model={model}>
      <output>{reservation}</output>
      <Options label={t('Time')} items={available} value={choice} onChange={choose} />
      <Button disabled={!canBook} onClick={book}>
        {props.profile.verb}
      </Button>
      <Button disabled={!choice} variant="secondary" onClick={cancel}>
        {t('Cancel')}
      </Button>
    </Process>
  )
}

export function Review(props: ReviewProps) {
  const { model, items, toggle, ready } = useReview(props)
  return (
    <Process model={model}>
      {props.checks.map((key) => (
        <Checkbox
          key={key}
          label={key}
          checked={items.includes(key)}
          disabled={model.complete}
          onChange={() => toggle(key)}
        />
      ))}
      <Button disabled={!ready} onClick={model.finish}>
        {props.profile.verb}
      </Button>
    </Process>
  )
}

export function Allocate(props: AllocateProps) {
  const { translate: t, locale } = useLocale()
  const { model, amount, change, available, valid, allocate } = useAllocation(props)
  return (
    <Process model={model}>
      <output>
        {t('Available')} {available.toLocaleString(locale)}
      </output>
      <NumberInput label={props.profile.measure} value={amount} min={1} onChange={change} />
      <Button disabled={!valid} onClick={allocate}>
        {props.profile.verb}
      </Button>
    </Process>
  )
}

export function Monitor(props: MonitorProps) {
  const { model, limit, change, exceeded } = useMonitor(props)
  return (
    <Process model={model}>
      <NumberInput
        label={props.profile.measure}
        min={-Number.MAX_SAFE_INTEGER}
        value={limit}
        onChange={change}
      />
      <Button disabled={!exceeded} onClick={model.finish}>
        {props.profile.verb}
      </Button>
    </Process>
  )
}
