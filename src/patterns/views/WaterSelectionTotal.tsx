import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Water supply. Supply a profile with three objects and three stages. */
export type WaterSelectionTotalProps = CompositionProps

const definition = {
  name: 'WaterSelectionTotal',
  group: 'app-water',
  title: 'Selection total | Water supply',
  preset: ['sum'],
} as const

export function WaterSelectionTotalView(props: WaterSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
