import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Room card. */
export type RoomCardProps = ActionProps

const definition = {
  name: 'RoomCard',
  group: 'home',
  title: 'Room card',
}

export function RoomCardView(props: RoomCardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
