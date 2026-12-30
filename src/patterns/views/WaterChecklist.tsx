import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Water supply. Supply a profile with three objects and three stages. */
export type WaterChecklistProps = CompositionProps

const definition = {
  name: 'WaterChecklist',
  group: 'app-water',
  title: 'Completeness check | Water supply',
  preset: ['quality'],
} as const

export function WaterChecklistView(props: WaterChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
