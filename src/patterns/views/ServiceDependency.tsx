import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Service dependencies. Override the default label and options through props. */
export type ServiceDependencyProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ServiceDependency',
  group: 'monitoring',
  title: 'Service dependencies',
  preset: ['net', 'Requests', ['cloud']],
} as const

export function ServiceDependencyView(props: ServiceDependencyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
