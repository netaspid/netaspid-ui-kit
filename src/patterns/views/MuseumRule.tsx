import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumRuleProps = CompositionProps

const definition = {
  name: 'MuseumRule',
  group: 'app-museum',
  title: 'Selection rule | Museum funds',
  preset: ['filter'],
} as const

export function MuseumRuleView(props: MuseumRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
