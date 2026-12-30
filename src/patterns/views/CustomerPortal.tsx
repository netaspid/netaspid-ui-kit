import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Client’s office. Override the default label and options through props. */
export type CustomerPortalProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CustomerPortal',
  group: 'templates',
  title: 'Client’s office',
  preset: ['sheet', 'Orders', ['New', 'On the way', 'Archive']],
} as const

export function CustomerPortalView(props: CustomerPortalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
