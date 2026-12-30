import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Development of software. Supply a profile with three objects and three stages. */
export type DevRelationProps = CompositionProps

const definition = {
  name: 'DevRelation',
  group: 'app-dev',
  title: 'Related item | Development of software',
  preset: ['relation'],
} as const

export function DevRelationView(props: DevRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
