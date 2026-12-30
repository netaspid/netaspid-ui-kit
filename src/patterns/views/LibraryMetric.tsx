import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Library. Supply a profile with three objects and three stages. */
export type LibraryMetricProps = CompositionProps

const definition = {
  name: 'LibraryMetric',
  group: 'app-library',
  title: 'Period indicator | Library',
  preset: ['metric'],
} as const

export function LibraryMetricView(props: LibraryMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
