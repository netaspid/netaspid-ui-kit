import { Segments, Steps, Tiles, ToggleList } from '../controls/Choices'
import { CalendarDay } from '../controls/Numbers'
import { Subject } from './Selection'
import type { Nested, NestedListProps } from './types'
import { useSelection } from './useSelection'

export function TimeSlots(props: Nested) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Time" navigate={props.onNavigate}>
      {() => (
        <Segments
          label={m.t('Time')}
          options={props.options ?? m.profile.slots ?? []}
          value={m.detail}
          onChange={m.change}
        />
      )}
    </Subject>
  )
}

export function CalendarGrid(props: Nested) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Calendar" navigate={props.onNavigate}>
      {() => <CalendarDay label={m.t('Date')} value={m.detail} onChange={m.change} />}
    </Subject>
  )
}

export function WeekdayPicker(props: NestedListProps) {
  const m = useSelection<readonly string[]>(props, [])
  const days = Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(m.locale, { weekday: 'long', timeZone: 'UTC' }).format(Date.UTC(1970, 0, i + 5)),
  )
  return (
    <Subject model={m} title="Recurrence" navigate={props.onNavigate}>
      {() => (
        <ToggleList
          label={m.t('Days')}
          options={props.options ?? days}
          value={m.detail}
          onChange={m.change}
        />
      )}
    </Subject>
  )
}

export function ResourceTimeline(props: Nested) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Timeline" navigate={props.onNavigate}>
      {(r) => (
        <Steps
          label={m.t('Time')}
          options={props.options ?? r.events?.map((e) => e.label) ?? m.profile.slots ?? []}
          value={m.detail}
          onChange={m.change}
        />
      )}
    </Subject>
  )
}

export function RoomSelector(props: Nested) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Room" navigate={props.onNavigate}>
      {() => <Tiles label={m.t('Room')} options={props.options ?? []} value={m.detail} onChange={m.change} />}
    </Subject>
  )
}

export function SlotMatrix(props: Nested) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Place" navigate={props.onNavigate}>
      {() => (
        <Tiles
          label={m.t('Place')}
          options={props.options ?? m.profile.slots ?? []}
          value={m.detail}
          onChange={m.change}
        />
      )}
    </Subject>
  )
}
