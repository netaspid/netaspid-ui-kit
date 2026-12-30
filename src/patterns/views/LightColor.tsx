import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** The color of the lights. Override the default label through props. */
export type LightColorProps = ControlProps & LabelProps

const definition = {
  name: 'LightColor',
  group: 'home',
  title: 'The color of the lights',
  preset: ['colors', 'Tape', []],
} as const

export function LightColorView(props: LightColorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
