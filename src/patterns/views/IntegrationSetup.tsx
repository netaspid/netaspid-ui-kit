import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Master of Integrations. Override the default label and options through props. */
export type IntegrationSetupProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'IntegrationSetup',
  group: 'advanced',
  title: 'Master of Integrations',
  preset: ['wizard', 'Export', ['Source', 'Format', 'Done']],
} as const

export function IntegrationSetupView(props: IntegrationSetupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
