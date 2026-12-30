import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Water supply. Supply a profile with three objects and three stages. */
export type WaterRelationProps = CompositionProps

const definition = {
  name: 'WaterRelation',
  group: 'app-water',
  title: 'Related item | Water supply',
  preset: ['relation'],
} as const

export function WaterRelationView(props: WaterRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
