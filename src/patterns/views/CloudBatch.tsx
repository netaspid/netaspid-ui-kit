import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudBatchProps = CompositionProps

const definition = {
  name: 'CloudBatch',
  group: 'app-cloud',
  title: 'Batch operation | Cloud resources',
  preset: ['bulk'],
} as const

export function CloudBatchView(props: CloudBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
