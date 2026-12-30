import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Tone scale. Override the default label through props. */
export type ColorRampProps = ControlProps & LabelProps

const definition = {
  name: 'ColorRamp',
  group: 'basic',
  title: 'Tone scale',
  preset: ['ramp', 'Indigo', []],
} as const

export function ColorRampView(props: ColorRampProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
