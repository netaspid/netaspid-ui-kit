import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Procurement. Supply a profile with three objects and three stages. */
export type SupplyChangesProps = CompositionProps

const definition = {
  name: 'SupplyChanges',
  group: 'app-supply',
  title: 'Change preview | Procurement',
  preset: ['audit'],
} as const

export function SupplyChangesView(props: SupplyChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
