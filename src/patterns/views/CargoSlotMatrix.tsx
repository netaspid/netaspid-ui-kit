import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Placement / Transportation. Supply a profile with three objects and three stages. */
export type CargoSlotMatrixProps = CompositionProps & NavigationProps

const definition = {
  name: 'CargoSlotMatrix',
  group: 'app-cargo',
  title: 'Placement | Transportation',
  preset: ['special2'],
} as const

export function CargoSlotMatrixView(props: CargoSlotMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
