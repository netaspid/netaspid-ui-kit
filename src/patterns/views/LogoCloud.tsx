import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Network of partners. Override the default label and options through props. */
export type LogoCloudProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LogoCloud',
  group: 'landing',
  title: 'Network of partners',
  preset: ['tiles', 'Partners', ['layers', 'bolt', 'box-stack', 'cloud']],
} as const

export function LogoCloudView(props: LogoCloudProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
