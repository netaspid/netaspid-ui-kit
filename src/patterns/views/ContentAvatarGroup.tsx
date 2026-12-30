import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Team / Editorial. Supply a profile with three objects and three stages. */
export type ContentAvatarGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'ContentAvatarGroup',
  group: 'app-content',
  title: 'Team | Editorial',
  preset: ['special4'],
} as const

export function ContentAvatarGroupView(props: ContentAvatarGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
