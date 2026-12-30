import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Premises / Salons and services. Supply a profile with three objects and three stages. */
export type SalonRoomSelectorProps = CompositionProps & NavigationProps

const definition = {
  name: 'SalonRoomSelector',
  group: 'app-salon',
  title: 'Premises | Salons and services',
  preset: ['special4'],
} as const

export function SalonRoomSelectorView(props: SalonRoomSelectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
