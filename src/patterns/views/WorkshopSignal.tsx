import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Production. Supply a profile with three objects and three stages. */
export type WorkshopSignalProps = CompositionProps

const definition = {
  name: 'WorkshopSignal',
  group: 'app-workshop',
  title: 'Analytics dashboard | Production',
  preset: ['trend'],
} as const

export function WorkshopSignalView(props: WorkshopSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
