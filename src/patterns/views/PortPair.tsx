import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortPairProps = CompositionProps

const definition = {
  name: 'PortPair',
  group: 'app-port',
  title: 'Record comparison | Maritime logistics',
  preset: ['compare'],
} as const

export function PortPairView(props: PortPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
