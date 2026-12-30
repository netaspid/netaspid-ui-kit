import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortRankProps = CompositionProps

const definition = {
  name: 'PortRank',
  group: 'app-port',
  title: 'Ranking | Maritime logistics',
  preset: ['rank'],
} as const

export function PortRankView(props: PortRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
