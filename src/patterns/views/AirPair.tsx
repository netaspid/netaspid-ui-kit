import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Air quality. Supply a profile with three objects and three stages. */
export type AirPairProps = CompositionProps

const definition = {
  name: 'AirPair',
  group: 'app-air',
  title: 'Record comparison | Air quality',
  preset: ['compare'],
} as const

export function AirPairView(props: AirPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
