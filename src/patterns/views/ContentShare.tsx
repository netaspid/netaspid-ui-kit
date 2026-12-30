import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Editorial. Supply a profile with three objects and three stages. */
export type ContentShareProps = CompositionProps

const definition = {
  name: 'ContentShare',
  group: 'app-content',
  title: 'Metric breakdown | Editorial',
  preset: ['split'],
} as const

export function ContentShareView(props: ContentShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
