import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / The power grid. Supply a profile with three objects and three stages. */
export type GridRuleProps = CompositionProps

const definition = {
  name: 'GridRule',
  group: 'app-grid',
  title: 'Selection rule | The power grid',
  preset: ['filter'],
} as const

export function GridRuleView(props: GridRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
