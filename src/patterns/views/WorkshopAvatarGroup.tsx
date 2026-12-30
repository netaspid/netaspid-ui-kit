import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Team / Production. Supply a profile with three objects and three stages. */
export type WorkshopAvatarGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'WorkshopAvatarGroup',
  group: 'app-workshop',
  title: 'Team | Production',
  preset: ['special4'],
} as const

export function WorkshopAvatarGroupView(props: WorkshopAvatarGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
