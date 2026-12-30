import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Team / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairAvatarGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'RepairAvatarGroup',
  group: 'app-repair',
  title: 'Team | Repair of machinery',
  preset: ['special4'],
} as const

export function RepairAvatarGroupView(props: RepairAvatarGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
