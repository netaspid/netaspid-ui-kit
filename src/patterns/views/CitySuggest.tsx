import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Cities’ clues. Override the default label and options through props. */
export type CitySuggestProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CitySuggest',
  group: 'forms',
  title: 'Cities’ clues',
  preset: ['search', 'City', ['Lipetsk', 'Moscow', 'Kazan', 'Tula', 'St. Petersburg']],
} as const

export function CitySuggestView(props: CitySuggestProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
