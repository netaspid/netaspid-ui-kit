import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Charity. Supply a profile with three objects and three stages. */
export type FundBatchProps = CompositionProps

const definition = {
  name: 'FundBatch',
  group: 'app-fund',
  title: 'Batch operation | Charity',
  preset: ['bulk'],
} as const

export function FundBatchView(props: FundBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
