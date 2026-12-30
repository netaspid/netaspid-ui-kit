import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Transportation. Supply a profile with three objects and three stages. */
export type CargoChecklistProps = CompositionProps

const definition = {
  name: 'CargoChecklist',
  group: 'app-cargo',
  title: 'Completeness check | Transportation',
  preset: ['quality'],
} as const

export function CargoChecklistView(props: CargoChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
