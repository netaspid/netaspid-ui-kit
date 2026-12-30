import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Product tour. Override the default label and options through props. */
export type TourStepsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TourSteps',
  group: 'feedback',
  title: 'Product tour',
  preset: ['wizard', 'First launch', ['Project', 'Team', 'Done']],
} as const

export function TourStepsView(props: TourStepsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
