import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Photo studios. Supply a profile with three objects and three stages. */
export type StudioProjectionProps = CompositionProps

const definition = {
  name: 'StudioProjection',
  group: 'app-studio',
  title: 'Period forecast | Photo studios',
  preset: ['forecast'],
} as const

export function StudioProjectionView(props: StudioProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
