import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Team / Printing. Supply a profile with three objects and three stages. */
export type PrintAvatarGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'PrintAvatarGroup',
  group: 'app-print',
  title: 'Team | Printing',
  preset: ['special4'],
} as const

export function PrintAvatarGroupView(props: PrintAvatarGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
