import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Translations. Supply a profile with three objects and three stages. */
export type LocaleSignalProps = CompositionProps

const definition = {
  name: 'LocaleSignal',
  group: 'app-locale',
  title: 'Analytics dashboard | Translations',
  preset: ['trend'],
} as const

export function LocaleSignalView(props: LocaleSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
