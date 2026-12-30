import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Photo studios. Supply a profile with three objects and three stages. */
export type StudioChangesProps = CompositionProps

const definition = {
  name: 'StudioChanges',
  group: 'app-studio',
  title: 'Change preview | Photo studios',
  preset: ['audit'],
} as const

export function StudioChangesView(props: StudioChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
