import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Signal threshold / Solar power. Supply a profile with three objects and three stages. */
export type SolarThresholdsProps = CompositionProps & NavigationProps

const definition = {
  name: 'SolarThresholds',
  group: 'app-solar',
  title: 'Signal threshold | Solar power',
  preset: ['special1'],
} as const

export function SolarThresholdsView(props: SolarThresholdsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
