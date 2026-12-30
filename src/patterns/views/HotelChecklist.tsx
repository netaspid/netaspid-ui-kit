import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Hotels. Supply a profile with three objects and three stages. */
export type HotelChecklistProps = CompositionProps

const definition = {
  name: 'HotelChecklist',
  group: 'app-hotel',
  title: 'Completeness check | Hotels',
  preset: ['quality'],
} as const

export function HotelChecklistView(props: HotelChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
