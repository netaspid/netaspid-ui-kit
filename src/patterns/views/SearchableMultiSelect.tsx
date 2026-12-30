import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Search and a few meanings. Override the default label and options through props. */
export type SearchableMultiSelectProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SearchableMultiSelect',
  group: 'forms',
  title: 'Search and a few meanings',
  preset: ['multicombo', 'Labels', ['Office', 'Home', 'Team', 'Media']],
} as const

export function SearchableMultiSelectView(props: SearchableMultiSelectProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
