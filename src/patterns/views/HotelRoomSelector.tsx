import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Premises / Hotels. Supply a profile with three objects and three stages. */
export type HotelRoomSelectorProps = CompositionProps & NavigationProps

const definition = {
  name: 'HotelRoomSelector',
  group: 'app-hotel',
  title: 'Premises | Hotels',
  preset: ['special4'],
} as const

export function HotelRoomSelectorView(props: HotelRoomSelectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
