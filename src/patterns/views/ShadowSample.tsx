import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Depth of shadow. Override the default label and options through props. */
export type ShadowSampleProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ShadowSample',
  group: 'basic',
  title: 'Depth of shadow',
  preset: ['layers', 'Height', ['0', '1', '2', '3']],
} as const

export function ShadowSampleView(props: ShadowSampleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
