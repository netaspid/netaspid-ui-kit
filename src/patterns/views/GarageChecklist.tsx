import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Autoservice. Supply a profile with three objects and three stages. */
export type GarageChecklistProps = CompositionProps

const definition = {
  name: 'GarageChecklist',
  group: 'app-garage',
  title: 'Completeness check | Autoservice',
  preset: ['quality'],
} as const

export function GarageChecklistView(props: GarageChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
