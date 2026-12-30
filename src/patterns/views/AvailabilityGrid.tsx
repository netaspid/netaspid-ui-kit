import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Availability grid. Override the default label and options through props. */
export type AvailabilityGridProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AvailabilityGrid',
  group: 'patterns',
  title: 'Availability grid',
  preset: ['matrix', 'Workplaces', ['user']],
} as const

export function AvailabilityGridView(props: AvailabilityGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
