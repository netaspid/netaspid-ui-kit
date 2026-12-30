import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Rate selection. Override the default label and options through props. */
export type PlanSelectorProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PlanSelector',
  group: 'landing',
  title: 'Rate selection',
  preset: ['choice', 'Subscription', ['Start', 'Profi', 'Business']],
} as const

export function PlanSelectorView(props: PlanSelectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
