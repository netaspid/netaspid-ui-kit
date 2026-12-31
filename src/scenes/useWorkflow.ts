import { useState } from 'react'
import { recordsOf } from '../domain/model'
import type { DomainProfile, DomainRecord, WorkflowState } from '../domain/types'
import { useHistory } from '../hooks/useHistory'
import { toggleValue } from '../hooks/useMultiValue'
import type { AllocateProps, MonitorProps, ReviewProps, Workflow } from './types'

export function useWorkflow(props: Workflow) {
  const profile: DomainProfile = props.profile
  const [id, setId] = useState(props.defaultActiveId)
  const history = useHistory<WorkflowState>(props, {
    records: recordsOf(profile),
    log: [],
    reservations: new Map(),
  })
  const { present: state } = history
  const record = state.records.find((r) => r.id === id) ?? state.records[0]
  function apply(patch: Partial<DomainRecord>, slot?: string) {
    const reservations = new Map(state.reservations)
    if (slot !== undefined) reservations.set(record.id, slot)
    history.commit({
      records: state.records.map((r) => (r === record ? { ...r, ...patch } : r)),
      reservations,
      log: [
        ...state.log,
        [record.name, patch.stage, slot, patch.amount].filter((x) => x !== undefined).join(' · '),
      ],
    })
  }

  function select(key: string) {
    setId(key)
    props.onSelect?.(key)
  }
  const last = profile.stages.at(-1)
  const complete = record?.stage === last
  const finish = () => apply({ stage: last })
  return { profile, history, state, record, select, apply, complete, finish, last }
}

export function useTransition(props: Workflow) {
  const model = useWorkflow(props)
  const { stages } = model.profile
  const next = stages[stages.indexOf(model.record?.stage ?? '') + 1]
  return { model, next, advance: () => model.apply({ stage: next }) }
}

export function useSchedule(props: Workflow) {
  const model = useWorkflow(props)
  const [choice, choose] = useState('')
  const reserved = new Set(model.state.reservations.values())
  const available = model.profile.slots?.filter((slot) => !reserved.has(slot)) ?? []
  const cancel = () => choose('')
  function book() {
    if (!available.includes(choice)) return
    model.apply({ stage: model.last }, choice)
    cancel()
  }
  return {
    model,
    choice,
    choose,
    available,
    canBook: !!choice && available.includes(choice),
    cancel,
    book,
    reservation: model.state.reservations.get(model.record?.id),
  }
}

export function useReview(props: ReviewProps) {
  const model = useWorkflow(props)
  const [checked, mark] = useState(new Map<string, string[]>())
  const id = model.record?.id
  const items = checked.get(id) ?? []
  const toggle = (key: string) => mark(new Map(checked).set(id, toggleValue(items, key)))
  const ready = !model.complete && props.checks.every((key) => items.includes(key))
  return { model, items, toggle, ready }
}

export function useAllocation(props: AllocateProps) {
  const model = useWorkflow(props)
  const [amount, change] = useState(1)
  const available = props.capacity - model.state.records.reduce((s, r) => s + (r.amount ?? 0), 0)
  const valid = amount > 0 && amount <= available
  const allocate = () => model.apply({ amount: (model.record.amount ?? 0) + amount, stage: model.last })
  return { model, amount, change, available, valid, allocate }
}

export function useMonitor(props: MonitorProps) {
  const model = useWorkflow(props)
  const [limit, change] = useState(props.threshold ?? model.profile.base ?? 0)
  const amount = model.record?.amount
  const exceeded = !model.complete && amount !== undefined && amount > limit
  return { model, limit, change, exceeded }
}
