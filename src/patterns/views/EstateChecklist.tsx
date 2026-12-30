import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Real estate. Supply a profile with three objects and three stages. */
export type EstateChecklistProps = CompositionProps

const definition = {
  name: 'EstateChecklist',
  group: 'app-estate',
  title: 'Completeness check | Real estate',
  preset: ['quality'],
} as const

export function EstateChecklistView(props: EstateChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
