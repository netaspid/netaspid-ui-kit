import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Harmonization of the discount. Override the default label and options through props. */
export type DiscountApprovalProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DiscountApproval',
  group: 'crm',
  title: 'Harmonization of the discount',
  preset: ['confirm', 'Confirm 8 %', ['approval']],
} as const

export function DiscountApprovalView(props: DiscountApprovalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
