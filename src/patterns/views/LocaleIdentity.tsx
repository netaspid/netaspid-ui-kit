import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Translations. Supply a profile with three objects and three stages. */
export type LocaleIdentityProps = CompositionProps

const definition = {
  name: 'LocaleIdentity',
  group: 'app-locale',
  title: 'Item details | Translations',
  preset: ['identity'],
} as const

export function LocaleIdentityView(props: LocaleIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
