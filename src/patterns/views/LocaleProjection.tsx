import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Translations. Supply a profile with three objects and three stages. */
export type LocaleProjectionProps = CompositionProps

const definition = {
  name: 'LocaleProjection',
  group: 'app-locale',
  title: 'Period forecast | Translations',
  preset: ['forecast'],
} as const

export function LocaleProjectionView(props: LocaleProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
