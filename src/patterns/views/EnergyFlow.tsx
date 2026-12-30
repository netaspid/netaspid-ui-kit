import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Energy flows. Override the default label and options through props. */
export type EnergyFlowProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'EnergyFlow',
  group: 'home',
  title: 'Energy flows',
  preset: ['net', 'Sources', ['energy']],
} as const

export function EnergyFlowView(props: EnergyFlowProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
