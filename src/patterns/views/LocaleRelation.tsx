import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Translations. Supply a profile with three objects and three stages. */
export type LocaleRelationProps = CompositionProps

const definition = {
  name: 'LocaleRelation',
  group: 'app-locale',
  title: 'Related item | Translations',
  preset: ['relation'],
} as const

export function LocaleRelationView(props: LocaleRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
