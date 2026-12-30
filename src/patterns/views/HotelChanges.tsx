import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Hotels. Supply a profile with three objects and three stages. */
export type HotelChangesProps = CompositionProps

const definition = {
  name: 'HotelChanges',
  group: 'app-hotel',
  title: 'Change preview | Hotels',
  preset: ['audit'],
} as const

export function HotelChangesView(props: HotelChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
