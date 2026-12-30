import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Verification of wiring. Override the default label and options through props. */
export type LedgerDiffProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LedgerDiff',
  group: 'patterns',
  title: 'Verification of wiring',
  preset: ['diff', 'Balance', ['8460', '8610']],
} as const

export function LedgerDiffView(props: LedgerDiffProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
