import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Solar power. Supply a profile with three objects and three stages. */
export type SolarRelationProps = CompositionProps

const definition = {
  name: 'SolarRelation',
  group: 'app-solar',
  title: 'Related item | Solar power',
  preset: ['relation'],
} as const

export function SolarRelationView(props: SolarRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
