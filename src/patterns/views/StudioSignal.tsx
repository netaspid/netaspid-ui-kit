import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Photo studios. Supply a profile with three objects and three stages. */
export type StudioSignalProps = CompositionProps

const definition = {
  name: 'StudioSignal',
  group: 'app-studio',
  title: 'Analytics dashboard | Photo studios',
  preset: ['trend'],
} as const

export function StudioSignalView(props: StudioSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
