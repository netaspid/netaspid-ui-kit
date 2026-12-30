import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Relocations. Supply a profile with three objects and three stages. */
export type MoveStatusActionProps = CompositionProps

const definition = {
  name: 'MoveStatusAction',
  group: 'app-move',
  title: 'Status action | Relocations',
  preset: ['action'],
} as const

export function MoveStatusActionView(props: MoveStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
