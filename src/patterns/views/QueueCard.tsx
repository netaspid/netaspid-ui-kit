import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Line card. */
export type QueueCardProps = ActionProps

const definition = {
  name: 'QueueCard',
  group: 'patterns',
  title: 'Line card',
}

export function QueueCardView(props: QueueCardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
