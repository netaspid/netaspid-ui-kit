import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Victories and defeats. Override the default label through props. */
export type WinLossProps = ControlProps & LabelProps

const definition = {
  name: 'WinLoss',
  group: 'charts',
  title: 'Victories and defeats',
  preset: ['wins', 'Sessions', []],
} as const

export function WinLossView(props: WinLossProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
