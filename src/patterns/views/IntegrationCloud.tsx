import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Integration. Override the default label and options through props. */
export type IntegrationCloudProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'IntegrationCloud',
  group: 'landing',
  title: 'Integration',
  preset: ['net', 'Connections', ['flow']],
} as const

export function IntegrationCloudView(props: IntegrationCloudProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
