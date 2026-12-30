import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Editorial. Supply a profile with three objects and three stages. */
export type ContentChangesProps = CompositionProps

const definition = {
  name: 'ContentChanges',
  group: 'app-content',
  title: 'Change preview | Editorial',
  preset: ['audit'],
} as const

export function ContentChangesView(props: ContentChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
