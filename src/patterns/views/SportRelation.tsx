import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Sports clubs. Supply a profile with three objects and three stages. */
export type SportRelationProps = CompositionProps

const definition = {
  name: 'SportRelation',
  group: 'app-sport',
  title: 'Related item | Sports clubs',
  preset: ['relation'],
} as const

export function SportRelationView(props: SportRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
