import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Photo studios. Supply a profile with three objects and three stages. */
export type StudioSelectionTotalProps = CompositionProps

const definition = {
  name: 'StudioSelectionTotal',
  group: 'app-studio',
  title: 'Selection total | Photo studios',
  preset: ['sum'],
} as const

export function StudioSelectionTotalView(props: StudioSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
