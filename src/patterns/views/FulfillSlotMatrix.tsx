import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Placement / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillSlotMatrixProps = CompositionProps & NavigationProps

const definition = {
  name: 'FulfillSlotMatrix',
  group: 'app-fulfill',
  title: 'Placement | Warehouse and equipment',
  preset: ['special2'],
} as const

export function FulfillSlotMatrixView(props: FulfillSlotMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
