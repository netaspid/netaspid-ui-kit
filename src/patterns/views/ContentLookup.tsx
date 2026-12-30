import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Editorial. Supply a profile with three objects and three stages. */
export type ContentLookupProps = CompositionProps

const definition = {
  name: 'ContentLookup',
  group: 'app-content',
  title: 'Item lookup | Editorial',
  preset: ['finder'],
} as const

export function ContentLookupView(props: ContentLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
