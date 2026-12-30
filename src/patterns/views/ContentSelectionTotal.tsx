import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Editorial. Supply a profile with three objects and three stages. */
export type ContentSelectionTotalProps = CompositionProps

const definition = {
  name: 'ContentSelectionTotal',
  group: 'app-content',
  title: 'Selection total | Editorial',
  preset: ['sum'],
} as const

export function ContentSelectionTotalView(props: ContentSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
