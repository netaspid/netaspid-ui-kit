import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Relocations. Supply a profile with three objects and three stages. */
export type MoveSignalProps = CompositionProps

const definition = {
  name: 'MoveSignal',
  group: 'app-move',
  title: 'Analytics dashboard | Relocations',
  preset: ['trend'],
} as const

export function MoveSignalView(props: MoveSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
