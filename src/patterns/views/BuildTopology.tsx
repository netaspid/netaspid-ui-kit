import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Links / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildTopologyProps = CompositionProps & NavigationProps

const definition = {
  name: 'BuildTopology',
  group: 'app-build',
  title: 'Links | Assembling systems',
  preset: ['special5'],
} as const

export function BuildTopologyView(props: BuildTopologyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
