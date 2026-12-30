import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Allocation of resources. Override the default label and options through props. */
export type ProvisioningFormProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ProvisioningForm',
  group: 'infrastructure',
  title: 'Allocation of resources',
  preset: ['wizard', 'A new resource', ['Type', 'Volume', 'Create']],
} as const

export function ProvisioningFormView(props: ProvisioningFormProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
