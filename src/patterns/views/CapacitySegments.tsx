import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Container composition. */
export type CapacitySegmentsProps = ActionProps

const definition = {
  name: 'CapacitySegments',
  group: 'patterns',
  title: 'Container composition',
}

export function CapacitySegmentsView(props: CapacitySegmentsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
