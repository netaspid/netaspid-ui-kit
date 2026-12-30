import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Consent centre. Override the default label and options through props. */
export type ConsentCenterProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ConsentCenter',
  group: 'web',
  title: 'Consent centre',
  preset: ['tri', 'Parameters', ['Settings', 'Analytics', 'Advertising']],
} as const

export function ConsentCenterView(props: ConsentCenterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
