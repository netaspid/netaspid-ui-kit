import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildRelationProps = CompositionProps

const definition = {
  name: 'BuildRelation',
  group: 'app-build',
  title: 'Related item | Assembling systems',
  preset: ['relation'],
} as const

export function BuildRelationView(props: BuildRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
