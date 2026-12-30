import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Editing / Data markup. Supply a profile with three objects and three stages. */
export type DatasetMentionsProps = CompositionProps & NavigationProps

const definition = {
  name: 'DatasetMentions',
  group: 'app-dataset',
  title: 'Editing | Data markup',
  preset: ['special2'],
} as const

export function DatasetMentionsView(props: DatasetMentionsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
