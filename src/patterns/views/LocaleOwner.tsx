import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Translations. Supply a profile with three objects and three stages. */
export type LocaleOwnerProps = CompositionProps

const definition = {
  name: 'LocaleOwner',
  group: 'app-locale',
  title: 'Assignee selection | Translations',
  preset: ['assign'],
} as const

export function LocaleOwnerView(props: LocaleOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
