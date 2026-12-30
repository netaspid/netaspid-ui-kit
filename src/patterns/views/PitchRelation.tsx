import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchRelationProps = CompositionProps

const definition = {
  name: 'PitchRelation',
  group: 'app-pitch',
  title: 'Related item | Advertising agency',
  preset: ['relation'],
} as const

export function PitchRelationView(props: PitchRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
