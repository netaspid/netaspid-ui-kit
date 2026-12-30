import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairLookupProps = CompositionProps

const definition = {
  name: 'RepairLookup',
  group: 'app-repair',
  title: 'Item lookup | Repair of machinery',
  preset: ['finder'],
} as const

export function RepairLookupView(props: RepairLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
