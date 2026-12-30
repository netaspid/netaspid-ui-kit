import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Team / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitAvatarGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'RecruitAvatarGroup',
  group: 'app-recruit',
  title: 'Team | Staff selection',
  preset: ['special4'],
} as const

export function RecruitAvatarGroupView(props: RecruitAvatarGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
