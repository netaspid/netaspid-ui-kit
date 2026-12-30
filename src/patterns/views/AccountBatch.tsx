import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Banking. Supply a profile with three objects and three stages. */
export type AccountBatchProps = CompositionProps

const definition = {
  name: 'AccountBatch',
  group: 'app-account',
  title: 'Batch operation | Banking',
  preset: ['bulk'],
} as const

export function AccountBatchView(props: AccountBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
