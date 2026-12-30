import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Team / Development of software. Supply a profile with three objects and three stages. */
export type DevAvatarGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'DevAvatarGroup',
  group: 'app-dev',
  title: 'Team | Development of software',
  preset: ['special4'],
} as const

export function DevAvatarGroupView(props: DevAvatarGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
