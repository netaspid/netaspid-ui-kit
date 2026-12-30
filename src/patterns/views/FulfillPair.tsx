import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillPairProps = CompositionProps

const definition = {
  name: 'FulfillPair',
  group: 'app-fulfill',
  title: 'Record comparison | Warehouse and equipment',
  preset: ['compare'],
} as const

export function FulfillPairView(props: FulfillPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
