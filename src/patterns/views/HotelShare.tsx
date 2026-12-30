import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Hotels. Supply a profile with three objects and three stages. */
export type HotelShareProps = CompositionProps

const definition = {
  name: 'HotelShare',
  group: 'app-hotel',
  title: 'Metric breakdown | Hotels',
  preset: ['split'],
} as const

export function HotelShareView(props: HotelShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
