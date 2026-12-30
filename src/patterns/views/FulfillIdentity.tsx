import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillIdentityProps = CompositionProps

const definition = {
  name: 'FulfillIdentity',
  group: 'app-fulfill',
  title: 'Item details | Warehouse and equipment',
  preset: ['identity'],
} as const

export function FulfillIdentityView(props: FulfillIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
