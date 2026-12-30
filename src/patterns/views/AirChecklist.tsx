import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Air quality. Supply a profile with three objects and three stages. */
export type AirChecklistProps = CompositionProps

const definition = {
  name: 'AirChecklist',
  group: 'app-air',
  title: 'Completeness check | Air quality',
  preset: ['quality'],
} as const

export function AirChecklistView(props: AirChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
