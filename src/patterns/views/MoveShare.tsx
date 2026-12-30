import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Relocations. Supply a profile with three objects and three stages. */
export type MoveShareProps = CompositionProps

const definition = {
  name: 'MoveShare',
  group: 'app-move',
  title: 'Metric breakdown | Relocations',
  preset: ['split'],
} as const

export function MoveShareView(props: MoveShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
