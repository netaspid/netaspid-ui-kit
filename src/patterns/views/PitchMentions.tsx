import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Editing / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchMentionsProps = CompositionProps & NavigationProps

const definition = {
  name: 'PitchMentions',
  group: 'app-pitch',
  title: 'Editing | Advertising agency',
  preset: ['special2'],
} as const

export function PitchMentionsView(props: PitchMentionsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
