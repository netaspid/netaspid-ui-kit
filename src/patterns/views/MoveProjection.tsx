import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Relocations. Supply a profile with three objects and three stages. */
export type MoveProjectionProps = CompositionProps

const definition = {
  name: 'MoveProjection',
  group: 'app-move',
  title: 'Period forecast | Relocations',
  preset: ['forecast'],
} as const

export function MoveProjectionView(props: MoveProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
