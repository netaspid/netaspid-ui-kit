import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Water consumption. Override the default label and options through props. */
export type WaterUsageProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'WaterUsage',
  group: 'home',
  title: 'Water consumption',
  preset: ['stacks', 'A month', ['Kitchen', 'Bathroom', 'Garden']],
} as const

export function WaterUsageView(props: WaterUsageProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
