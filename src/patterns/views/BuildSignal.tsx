import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildSignalProps = CompositionProps

const definition = {
  name: 'BuildSignal',
  group: 'app-build',
  title: 'Analytics dashboard | Assembling systems',
  preset: ['trend'],
} as const

export function BuildSignalView(props: BuildSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
