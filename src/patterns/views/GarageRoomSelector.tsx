import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Premises / Autoservice. Supply a profile with three objects and three stages. */
export type GarageRoomSelectorProps = CompositionProps & NavigationProps

const definition = {
  name: 'GarageRoomSelector',
  group: 'app-garage',
  title: 'Premises | Autoservice',
  preset: ['special4'],
} as const

export function GarageRoomSelectorView(props: GarageRoomSelectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
