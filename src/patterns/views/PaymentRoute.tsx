import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Translation scheme. Override the default label and options through props. */
export type PaymentRouteProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PaymentRoute',
  group: 'patterns',
  title: 'Translation scheme',
  preset: ['path', 'Translation', ['Source', 'Service', 'Account']],
} as const

export function PaymentRouteView(props: PaymentRouteProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
