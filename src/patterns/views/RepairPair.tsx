import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairPairProps = CompositionProps

const definition = {
  name: 'RepairPair',
  group: 'app-repair',
  title: 'Record comparison | Repair of machinery',
  preset: ['compare'],
} as const

export function RepairPairView(props: RepairPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
