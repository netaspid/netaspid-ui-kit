import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Photo studios. Supply a profile with three objects and three stages. */
export type StudioShareProps = CompositionProps

const definition = {
  name: 'StudioShare',
  group: 'app-studio',
  title: 'Metric breakdown | Photo studios',
  preset: ['split'],
} as const

export function StudioShareView(props: StudioShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
