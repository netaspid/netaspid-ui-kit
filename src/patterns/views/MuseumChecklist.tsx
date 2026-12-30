import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumChecklistProps = CompositionProps

const definition = {
  name: 'MuseumChecklist',
  group: 'app-museum',
  title: 'Completeness check | Museum funds',
  preset: ['quality'],
} as const

export function MuseumChecklistView(props: MuseumChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
