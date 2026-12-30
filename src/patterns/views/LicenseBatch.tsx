import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseBatchProps = CompositionProps

const definition = {
  name: 'LicenseBatch',
  group: 'app-license',
  title: 'Batch operation | Subscriptions and licences',
  preset: ['bulk'],
} as const

export function LicenseBatchView(props: LicenseBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
