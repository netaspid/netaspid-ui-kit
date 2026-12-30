import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Team / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardAvatarGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'OnboardAvatarGroup',
  group: 'app-onboard',
  title: 'Team | Staff adaptation',
  preset: ['special4'],
} as const

export function OnboardAvatarGroupView(props: OnboardAvatarGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
