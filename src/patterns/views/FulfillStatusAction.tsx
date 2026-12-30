import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillStatusActionProps = CompositionProps

const definition = {
  name: 'FulfillStatusAction',
  group: 'app-fulfill',
  title: 'Status action | Warehouse and equipment',
  preset: ['action'],
} as const

export function FulfillStatusActionView(props: FulfillStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
