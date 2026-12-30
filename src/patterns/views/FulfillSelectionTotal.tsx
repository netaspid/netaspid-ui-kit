import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillSelectionTotalProps = CompositionProps

const definition = {
  name: 'FulfillSelectionTotal',
  group: 'app-fulfill',
  title: 'Selection total | Warehouse and equipment',
  preset: ['sum'],
} as const

export function FulfillSelectionTotalView(props: FulfillSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
