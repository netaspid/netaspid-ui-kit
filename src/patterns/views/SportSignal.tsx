import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Sports clubs. Supply a profile with three objects and three stages. */
export type SportSignalProps = CompositionProps

const definition = {
  name: 'SportSignal',
  group: 'app-sport',
  title: 'Analytics dashboard | Sports clubs',
  preset: ['trend'],
} as const

export function SportSignalView(props: SportSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
