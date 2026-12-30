import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierRelationProps = CompositionProps

const definition = {
  name: 'CourierRelation',
  group: 'app-courier',
  title: 'Related item | Courier delivery',
  preset: ['relation'],
} as const

export function CourierRelationView(props: CourierRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
