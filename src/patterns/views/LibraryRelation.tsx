import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Library. Supply a profile with three objects and three stages. */
export type LibraryRelationProps = CompositionProps

const definition = {
  name: 'LibraryRelation',
  group: 'app-library',
  title: 'Related item | Library',
  preset: ['relation'],
} as const

export function LibraryRelationView(props: LibraryRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
