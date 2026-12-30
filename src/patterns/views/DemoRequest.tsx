import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Application for consultation. Override the default label and options through props. */
export type DemoRequestProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DemoRequest',
  group: 'landing',
  title: 'Application for consultation',
  preset: ['address', 'Address', ['Kazan', 'Moscow', 'Lipetsk']],
} as const

export function DemoRequestView(props: DemoRequestProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
