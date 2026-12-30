import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Telecom. Supply a profile with three objects and three stages. */
export type TowerChecklistProps = CompositionProps

const definition = {
  name: 'TowerChecklist',
  group: 'app-tower',
  title: 'Completeness check | Telecom',
  preset: ['quality'],
} as const

export function TowerChecklistView(props: TowerChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
