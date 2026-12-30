import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Editorial. Supply a profile with three objects and three stages. */
export type ContentPairProps = CompositionProps

const definition = {
  name: 'ContentPair',
  group: 'app-content',
  title: 'Record comparison | Editorial',
  preset: ['compare'],
} as const

export function ContentPairView(props: ContentPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
