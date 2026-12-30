import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Water supply. Supply a profile with three objects and three stages. */
export type WaterProjectionProps = CompositionProps

const definition = {
  name: 'WaterProjection',
  group: 'app-water',
  title: 'Period forecast | Water supply',
  preset: ['forecast'],
} as const

export function WaterProjectionView(props: WaterProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
