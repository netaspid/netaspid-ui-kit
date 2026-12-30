import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillChangesProps = CompositionProps

const definition = {
  name: 'FulfillChanges',
  group: 'app-fulfill',
  title: 'Change preview | Warehouse and equipment',
  preset: ['audit'],
} as const

export function FulfillChangesView(props: FulfillChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
