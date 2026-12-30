import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Placement / On-site service. Supply a profile with three objects and three stages. */
export type FieldSlotMatrixProps = CompositionProps & NavigationProps

const definition = {
  name: 'FieldSlotMatrix',
  group: 'app-field',
  title: 'Placement | On-site service',
  preset: ['special2'],
} as const

export function FieldSlotMatrixView(props: FieldSlotMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
