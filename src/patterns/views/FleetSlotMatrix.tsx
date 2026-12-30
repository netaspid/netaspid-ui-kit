import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Placement / Fleet management. Supply a profile with three objects and three stages. */
export type FleetSlotMatrixProps = CompositionProps & NavigationProps

const definition = {
  name: 'FleetSlotMatrix',
  group: 'app-fleet',
  title: 'Placement | Fleet management',
  preset: ['special2'],
} as const

export function FleetSlotMatrixView(props: FleetSlotMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
