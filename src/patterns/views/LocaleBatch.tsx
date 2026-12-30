import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Translations. Supply a profile with three objects and three stages. */
export type LocaleBatchProps = CompositionProps

const definition = {
  name: 'LocaleBatch',
  group: 'app-locale',
  title: 'Batch operation | Translations',
  preset: ['bulk'],
} as const

export function LocaleBatchView(props: LocaleBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
