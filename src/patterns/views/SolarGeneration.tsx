import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Panel generation. Override the default label and options through props. */
export type SolarGenerationProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SolarGeneration',
  group: 'home',
  title: 'Panel generation',
  preset: ['compare', 'One day', ['Produced', 'Spent']],
} as const

export function SolarGenerationView(props: SolarGenerationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
