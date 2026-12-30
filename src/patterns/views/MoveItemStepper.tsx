import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Number of seats / Relocations. Supply a profile with three objects and three stages. */
export type MoveItemStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'MoveItemStepper',
  group: 'app-move',
  title: 'Number of seats | Relocations',
  preset: ['special5'],
} as const

export function MoveItemStepperView(props: MoveItemStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
