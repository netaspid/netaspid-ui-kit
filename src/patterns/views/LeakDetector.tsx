import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Leak sensors. Override the default label and options through props. */
export type LeakDetectorProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LeakDetector',
  group: 'home',
  title: 'Leak sensors',
  preset: ['matrix', 'Zones', ['water']],
} as const

export function LeakDetectorView(props: LeakDetectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
