import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Printing. Supply a profile with three objects and three stages. */
export type PrintSignalProps = CompositionProps

const definition = {
  name: 'PrintSignal',
  group: 'app-print',
  title: 'Analytics dashboard | Printing',
  preset: ['trend'],
} as const

export function PrintSignalView(props: PrintSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
