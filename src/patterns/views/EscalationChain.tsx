import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Escalation. Override the default label and options through props. */
export type EscalationChainProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'EscalationChain',
  group: 'monitoring',
  title: 'Escalation',
  preset: ['path', 'Shift duty', ['L1', 'L2', 'L3']],
} as const

export function EscalationChainView(props: EscalationChainProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
