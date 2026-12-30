import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Library. Supply a profile with three objects and three stages. */
export type LibraryThresholdProps = CompositionProps

const definition = {
  name: 'LibraryThreshold',
  group: 'app-library',
  title: 'Threshold check | Library',
  preset: ['limit'],
} as const

export function LibraryThresholdView(props: LibraryThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
