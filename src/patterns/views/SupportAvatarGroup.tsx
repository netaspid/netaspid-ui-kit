import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Team / Support. Supply a profile with three objects and three stages. */
export type SupportAvatarGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'SupportAvatarGroup',
  group: 'app-support',
  title: 'Team | Support',
  preset: ['special4'],
} as const

export function SupportAvatarGroupView(props: SupportAvatarGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
