import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Data markup. Supply a profile with three objects and three stages. */
export type DatasetRuleProps = CompositionProps

const definition = {
  name: 'DatasetRule',
  group: 'app-dataset',
  title: 'Selection rule | Data markup',
  preset: ['filter'],
} as const

export function DatasetRuleView(props: DatasetRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
