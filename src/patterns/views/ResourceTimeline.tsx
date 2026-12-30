import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Reservations. Override the default label and options through props. */
export type ResourceTimelineProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ResourceTimeline',
  group: 'patterns',
  title: 'Reservations',
  preset: ['history', 'Cabinet', ['9', '10', '11', '12', '13']],
} as const

export function ResourceTimelineView(props: ResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
