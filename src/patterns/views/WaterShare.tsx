import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Water supply. Supply a profile with three objects and three stages. */
export type WaterShareProps = CompositionProps

const definition = {
  name: 'WaterShare',
  group: 'app-water',
  title: 'Metric breakdown | Water supply',
  preset: ['split'],
} as const

export function WaterShareView(props: WaterShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
