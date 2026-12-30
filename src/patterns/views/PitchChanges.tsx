import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchChangesProps = CompositionProps

const definition = {
  name: 'PitchChanges',
  group: 'app-pitch',
  title: 'Change preview | Advertising agency',
  preset: ['audit'],
} as const

export function PitchChangesView(props: PitchChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
