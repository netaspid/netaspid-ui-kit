import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Development of software. Supply a profile with three objects and three stages. */
export type DevPairProps = CompositionProps

const definition = {
  name: 'DevPair',
  group: 'app-dev',
  title: 'Record comparison | Development of software',
  preset: ['compare'],
} as const

export function DevPairView(props: DevPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
