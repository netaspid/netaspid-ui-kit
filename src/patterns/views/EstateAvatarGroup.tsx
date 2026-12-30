import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Team / Real estate. Supply a profile with three objects and three stages. */
export type EstateAvatarGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'EstateAvatarGroup',
  group: 'app-estate',
  title: 'Team | Real estate',
  preset: ['special4'],
} as const

export function EstateAvatarGroupView(props: EstateAvatarGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
