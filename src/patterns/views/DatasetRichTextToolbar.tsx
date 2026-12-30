import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Note / Data markup. Supply a profile with three objects and three stages. */
export type DatasetRichTextToolbarProps = CompositionProps & NavigationProps

const definition = {
  name: 'DatasetRichTextToolbar',
  group: 'app-dataset',
  title: 'Note | Data markup',
  preset: ['special4'],
} as const

export function DatasetRichTextToolbarView(props: DatasetRichTextToolbarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
