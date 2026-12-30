import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Placement / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierSlotMatrixProps = CompositionProps & NavigationProps

const definition = {
  name: 'CourierSlotMatrix',
  group: 'app-courier',
  title: 'Placement | Courier delivery',
  preset: ['special2'],
} as const

export function CourierSlotMatrixView(props: CourierSlotMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
