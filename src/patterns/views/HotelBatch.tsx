import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Hotels. Supply a profile with three objects and three stages. */
export type HotelBatchProps = CompositionProps

const definition = {
  name: 'HotelBatch',
  group: 'app-hotel',
  title: 'Batch operation | Hotels',
  preset: ['bulk'],
} as const

export function HotelBatchView(props: HotelBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
