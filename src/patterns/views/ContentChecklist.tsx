import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Editorial. Supply a profile with three objects and three stages. */
export type ContentChecklistProps = CompositionProps

const definition = {
  name: 'ContentChecklist',
  group: 'app-content',
  title: 'Completeness check | Editorial',
  preset: ['quality'],
} as const

export function ContentChecklistView(props: ContentChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
