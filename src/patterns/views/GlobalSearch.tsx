import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Search by section. Override the default label and options through props. */
export type GlobalSearchProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'GlobalSearch',
  group: 'advanced',
  title: 'Search by section',
  preset: ['search', 'The whole system', ['Profile', 'Settings', 'Subscriptions', 'Payments']],
} as const

export function GlobalSearchView(props: GlobalSearchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
