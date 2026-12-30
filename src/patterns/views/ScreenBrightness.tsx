import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Screen brightness. Override the default label and options through props. */
export type ScreenBrightnessProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ScreenBrightness',
  group: 'os',
  title: 'Screen brightness',
  preset: ['range', 'Screen', ['65', '%']],
} as const

export function ScreenBrightnessView(props: ScreenBrightnessProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
