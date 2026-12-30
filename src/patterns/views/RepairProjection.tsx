import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairProjectionProps = CompositionProps

const definition = {
  name: 'RepairProjection',
  group: 'app-repair',
  title: 'Period forecast | Repair of machinery',
  preset: ['forecast'],
} as const

export function RepairProjectionView(props: RepairProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
