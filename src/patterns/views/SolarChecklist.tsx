import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Solar power. Supply a profile with three objects and three stages. */
export type SolarChecklistProps = CompositionProps

const definition = {
  name: 'SolarChecklist',
  group: 'app-solar',
  title: 'Completeness check | Solar power',
  preset: ['quality'],
} as const

export function SolarChecklistView(props: SolarChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
