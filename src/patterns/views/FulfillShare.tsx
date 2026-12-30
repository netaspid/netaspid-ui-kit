import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillShareProps = CompositionProps

const definition = {
  name: 'FulfillShare',
  group: 'app-fulfill',
  title: 'Metric breakdown | Warehouse and equipment',
  preset: ['split'],
} as const

export function FulfillShareView(props: FulfillShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
