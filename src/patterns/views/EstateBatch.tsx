import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Real estate. Supply a profile with three objects and three stages. */
export type EstateBatchProps = CompositionProps

const definition = {
  name: 'EstateBatch',
  group: 'app-estate',
  title: 'Batch operation | Real estate',
  preset: ['bulk'],
} as const

export function EstateBatchView(props: EstateBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
