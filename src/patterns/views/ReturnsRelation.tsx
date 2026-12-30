import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsRelationProps = CompositionProps

const definition = {
  name: 'ReturnsRelation',
  group: 'app-returns',
  title: 'Related item | Reverse logistics',
  preset: ['relation'],
} as const

export function ReturnsRelationView(props: ReturnsRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
