import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Translations. Supply a profile with three objects and three stages. */
export type LocaleThresholdProps = CompositionProps

const definition = {
  name: 'LocaleThreshold',
  group: 'app-locale',
  title: 'Threshold check | Translations',
  preset: ['limit'],
} as const

export function LocaleThresholdView(props: LocaleThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
