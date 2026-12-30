import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalBatchProps = CompositionProps

const definition = {
  name: 'MunicipalBatch',
  group: 'app-municipal',
  title: 'Batch operation | Urban services',
  preset: ['bulk'],
} as const

export function MunicipalBatchView(props: MunicipalBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
