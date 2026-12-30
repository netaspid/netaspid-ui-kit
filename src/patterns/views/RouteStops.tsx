import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Stops. Override the default label and options through props. */
export type RouteStopsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RouteStops',
  group: 'patterns',
  title: 'Stops',
  preset: ['reorder', 'Route', ['Warehouse', 'Item 7', 'Office']],
} as const

export function RouteStopsView(props: RouteStopsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
