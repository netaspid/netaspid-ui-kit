import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Translations. Supply a profile with three objects and three stages. */
export type LocaleStatusActionProps = CompositionProps

const definition = {
  name: 'LocaleStatusAction',
  group: 'app-locale',
  title: 'Status action | Translations',
  preset: ['action'],
} as const

export function LocaleStatusActionView(props: LocaleStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
