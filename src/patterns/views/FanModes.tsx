import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Extract. Override the default label and options through props. */
export type FanModesProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FanModes',
  group: 'home',
  title: 'Extract',
  preset: ['seg', 'Speed', ['Quietly', 'Norma', 'Turbo']],
} as const

export function FanModesView(props: FanModesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
