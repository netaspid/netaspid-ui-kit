import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Placement / The railway. Supply a profile with three objects and three stages. */
export type RailSlotMatrixProps = CompositionProps & NavigationProps

const definition = {
  name: 'RailSlotMatrix',
  group: 'app-rail',
  title: 'Placement | The railway',
  preset: ['special2'],
} as const

export function RailSlotMatrixView(props: RailSlotMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
