import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Premises / Photo studios. Supply a profile with three objects and three stages. */
export type StudioRoomSelectorProps = CompositionProps & NavigationProps

const definition = {
  name: 'StudioRoomSelector',
  group: 'app-studio',
  title: 'Premises | Photo studios',
  preset: ['special4'],
} as const

export function StudioRoomSelectorView(props: StudioRoomSelectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
