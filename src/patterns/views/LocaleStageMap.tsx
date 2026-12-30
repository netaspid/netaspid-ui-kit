import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Translations. Supply a profile with three objects and three stages. */
export type LocaleStageMapProps = CompositionProps

const definition = {
  name: 'LocaleStageMap',
  group: 'app-locale',
  title: 'Transition matrix | Translations',
  preset: ['matrix'],
} as const

export function LocaleStageMapView(props: LocaleStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
