import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Real estate. Supply a profile with three objects and three stages. */
export type EstateSignalProps = CompositionProps

const definition = {
  name: 'EstateSignal',
  group: 'app-estate',
  title: 'Analytics dashboard | Real estate',
  preset: ['trend'],
} as const

export function EstateSignalView(props: EstateSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
