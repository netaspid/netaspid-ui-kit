import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Signal threshold / Air quality. Supply a profile with three objects and three stages. */
export type AirThresholdsProps = CompositionProps & NavigationProps

const definition = {
  name: 'AirThresholds',
  group: 'app-air',
  title: 'Signal threshold | Air quality',
  preset: ['special1'],
} as const

export function AirThresholdsView(props: AirThresholdsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
