import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalStageMapProps = CompositionProps

const definition = {
  name: 'RentalStageMap',
  group: 'app-rental',
  title: 'Transition matrix | Rental of equipment',
  preset: ['matrix'],
} as const

export function RentalStageMapView(props: RentalStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
