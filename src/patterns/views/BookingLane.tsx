import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Employment lane. */
export type BookingLaneProps = ActionProps

const definition = {
  name: 'BookingLane',
  group: 'patterns',
  title: 'Employment lane',
}

export function BookingLaneView(props: BookingLaneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
