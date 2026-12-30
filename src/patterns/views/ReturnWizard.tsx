import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Return of purchase. Override the default label and options through props. */
export type ReturnWizardProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ReturnWizard',
  group: 'shop',
  title: 'Return of purchase',
  preset: ['wizard', 'Order 21', ['Goods', 'Reason', 'Request']],
} as const

export function ReturnWizardView(props: ReturnWizardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
