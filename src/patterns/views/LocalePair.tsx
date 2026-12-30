import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Translations. Supply a profile with three objects and three stages. */
export type LocalePairProps = CompositionProps

const definition = {
  name: 'LocalePair',
  group: 'app-locale',
  title: 'Record comparison | Translations',
  preset: ['compare'],
} as const

export function LocalePairView(props: LocalePairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
