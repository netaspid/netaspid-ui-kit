import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsBatchProps = CompositionProps

const definition = {
  name: 'ReturnsBatch',
  group: 'app-returns',
  title: 'Batch operation | Reverse logistics',
  preset: ['bulk'],
} as const

export function ReturnsBatchView(props: ReturnsBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
