import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Hotels. Supply a profile with three objects and three stages. */
export type HotelJournalProps = CompositionProps

const definition = {
  name: 'HotelJournal',
  group: 'app-hotel',
  title: 'Route history | Hotels',
  preset: ['log'],
} as const

export function HotelJournalView(props: HotelJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
