import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Printing. Supply a profile with three objects and three stages. */
export type PrintThresholdProps = CompositionProps

const definition = {
  name: 'PrintThreshold',
  group: 'app-print',
  title: 'Threshold check | Printing',
  preset: ['limit'],
} as const

export function PrintThresholdView(props: PrintThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
