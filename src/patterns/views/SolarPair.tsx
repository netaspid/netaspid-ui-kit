import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Solar power. Supply a profile with three objects and three stages. */
export type SolarPairProps = CompositionProps

const definition = {
  name: 'SolarPair',
  group: 'app-solar',
  title: 'Record comparison | Solar power',
  preset: ['compare'],
} as const

export function SolarPairView(props: SolarPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
