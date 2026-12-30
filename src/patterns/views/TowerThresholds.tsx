import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Signal threshold / Telecom. Supply a profile with three objects and three stages. */
export type TowerThresholdsProps = CompositionProps & NavigationProps

const definition = {
  name: 'TowerThresholds',
  group: 'app-tower',
  title: 'Signal threshold | Telecom',
  preset: ['special1'],
} as const

export function TowerThresholdsView(props: TowerThresholdsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
