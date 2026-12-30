import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillProjectionProps = CompositionProps

const definition = {
  name: 'FulfillProjection',
  group: 'app-fulfill',
  title: 'Period forecast | Warehouse and equipment',
  preset: ['forecast'],
} as const

export function FulfillProjectionView(props: FulfillProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
