import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Layout of the strip. Override the default label and options through props. */
export type RaidStripeProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RaidStripe',
  group: 'infrastructure',
  title: 'Layout of the strip',
  preset: ['matrix', 'RAID 6', ['drive']],
} as const

export function RaidStripeView(props: RaidStripeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
