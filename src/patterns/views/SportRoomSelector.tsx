import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Premises / Sports clubs. Supply a profile with three objects and three stages. */
export type SportRoomSelectorProps = CompositionProps & NavigationProps

const definition = {
  name: 'SportRoomSelector',
  group: 'app-sport',
  title: 'Premises | Sports clubs',
  preset: ['special4'],
} as const

export function SportRoomSelectorView(props: SportRoomSelectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
