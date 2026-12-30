import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortBatchProps = CompositionProps

const definition = {
  name: 'PortBatch',
  group: 'app-port',
  title: 'Batch operation | Maritime logistics',
  preset: ['bulk'],
} as const

export function PortBatchView(props: PortBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
