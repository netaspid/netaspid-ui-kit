import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Bonus bill. Override the default label and options through props. */
export type LoyaltyWalletProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LoyaltyWallet',
  group: 'shop',
  title: 'Bonus bill',
  preset: ['sheet', 'Balls', ['Available', 'Accrued', 'Write off']],
} as const

export function LoyaltyWalletView(props: LoyaltyWalletProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
