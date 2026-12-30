import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Links / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroTopologyProps = CompositionProps & NavigationProps

const definition = {
  name: 'AgroTopology',
  group: 'app-agro',
  title: 'Links | Greenhouses',
  preset: ['special5'],
} as const

export function AgroTopologyView(props: AgroTopologyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
