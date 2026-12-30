import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Real estate. Supply a profile with three objects and three stages. */
export type EstateRelationProps = CompositionProps

const definition = {
  name: 'EstateRelation',
  group: 'app-estate',
  title: 'Related item | Real estate',
  preset: ['relation'],
} as const

export function EstateRelationView(props: EstateRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
