import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Water supply. Supply a profile with three objects and three stages. */
export type WaterPairProps = CompositionProps

const definition = {
  name: 'WaterPair',
  group: 'app-water',
  title: 'Record comparison | Water supply',
  preset: ['compare'],
} as const

export function WaterPairView(props: WaterPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
