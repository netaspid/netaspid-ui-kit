import { useValue } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import { recordsOf } from './model'
import type { ControlState, DomainPatternProps, DomainRecord, RuleProps } from './types'

export function useSelection<T>(props: DomainPatternProps<T>, initial: T) {
  const { profile, label } = props
  const { locale, translate: t } = useLocale()
  const records = recordsOf(profile)
  const [state, update] = useValue<ControlState<T>>(props, {
    activeId: props.initialState?.activeId ?? records[0]?.id ?? '',
    detail: props.initialState?.detail ?? initial,
  })
  const record = records.find((r) => r.id === state.activeId) ?? records[0]
  const detail = state.activeId === record?.id ? state.detail : initial
  function select(row: DomainRecord, next = initial) {
    if (row.id !== record?.id || !Object.is(detail, next)) update({ activeId: row.id, detail: next })
  }
  function change(next: T) {
    if (record) select(record, next)
  }
  function format(amount?: number) {
    return amount === undefined ? '—' : (amount.toLocaleString(locale) + ' ' + t(profile.unit)).trim()
  }
  return { profile, records, record, detail, select, change, format, locale, t, label }
}

export function useIdentity(props: DomainPatternProps) {
  const m = useSelection(props, '')
  const index = m.records.indexOf(m.record)
  function move(step: number) {
    const count = m.records.length
    if (count) m.select(m.records[(index + step + count) % count])
  }
  return { m, position: index + 1, previous: () => move(-1), next: () => move(1) }
}

export function useRule(props: RuleProps) {
  const m = useSelection(props, { limit: props.profile.base ?? 0, maximum: false })
  const { limit, maximum } = m.detail
  const matching = m.records.filter(
    (r) => r.amount !== undefined && (maximum ? r.amount <= limit : r.amount >= limit),
  )
  const toggle = () => m.change({ limit, maximum: !maximum })
  const setLimit = (value: number) => m.change({ limit: value, maximum })
  return { m, matching, toggle, setLimit }
}
