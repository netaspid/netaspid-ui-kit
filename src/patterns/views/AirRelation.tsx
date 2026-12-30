import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Air quality. Supply a profile with three objects and three stages. */
export type AirRelationProps = CompositionProps

const definition = {
  name: 'AirRelation',
  group: 'app-air',
  title: 'Related item | Air quality',
  preset: ['relation'],
} as const

export function AirRelationView(props: AirRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
