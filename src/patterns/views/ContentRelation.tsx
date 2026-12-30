import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Editorial. Supply a profile with three objects and three stages. */
export type ContentRelationProps = CompositionProps

const definition = {
  name: 'ContentRelation',
  group: 'app-content',
  title: 'Related item | Editorial',
  preset: ['relation'],
} as const

export function ContentRelationView(props: ContentRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
