import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Observation procedures. Override the default label and options through props. */
export type WatchListProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'WatchList',
  group: 'monitoring',
  title: 'Observation procedures',
  preset: ['reorder', 'In focus', ['API', 'Billing', 'Authorization']],
} as const

export function WatchListView(props: WatchListProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
