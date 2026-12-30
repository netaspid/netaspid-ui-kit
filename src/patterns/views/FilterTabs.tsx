import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Section filters. Override the default label and options through props. */
export type FilterTabsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FilterTabs',
  group: 'navigation',
  title: 'Section filters',
  preset: ['seg', 'Show me', ['All', 'Current', 'Archive']],
} as const

export function FilterTabsView(props: FilterTabsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
