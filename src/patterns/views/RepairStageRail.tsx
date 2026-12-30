import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairStageRailProps = CompositionProps & NavigationProps

const definition = {
  name: 'RepairStageRail',
  group: 'app-repair',
  title: 'Transition | Repair of machinery',
  preset: ['special0'],
} as const

export function RepairStageRailView(props: RepairStageRailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
