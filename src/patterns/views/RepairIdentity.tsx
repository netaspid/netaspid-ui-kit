import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairIdentityProps = CompositionProps

const definition = {
  name: 'RepairIdentity',
  group: 'app-repair',
  title: 'Item details | Repair of machinery',
  preset: ['identity'],
} as const

export function RepairIdentityView(props: RepairIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
