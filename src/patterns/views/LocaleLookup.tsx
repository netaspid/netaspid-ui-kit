import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Translations. Supply a profile with three objects and three stages. */
export type LocaleLookupProps = CompositionProps

const definition = {
  name: 'LocaleLookup',
  group: 'app-locale',
  title: 'Item lookup | Translations',
  preset: ['finder'],
} as const

export function LocaleLookupView(props: LocaleLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
