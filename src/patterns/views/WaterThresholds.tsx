import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Signal threshold / Water supply. Supply a profile with three objects and three stages. */
export type WaterThresholdsProps = CompositionProps & NavigationProps

const definition = {
  name: 'WaterThresholds',
  group: 'app-water',
  title: 'Signal threshold | Water supply',
  preset: ['special1'],
} as const

export function WaterThresholdsView(props: WaterThresholdsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
