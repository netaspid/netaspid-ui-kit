import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Empty search result. Override the default label and options through props. */
export type EmptySearchProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'EmptySearch',
  group: 'feedback',
  title: 'Empty search result',
  preset: ['search', 'Empty results', ['North', 'West', 'Centre']],
} as const

export function EmptySearchView(props: EmptySearchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
