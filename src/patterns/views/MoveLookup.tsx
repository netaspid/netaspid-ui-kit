import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Relocations. Supply a profile with three objects and three stages. */
export type MoveLookupProps = CompositionProps

const definition = {
  name: 'MoveLookup',
  group: 'app-move',
  title: 'Item lookup | Relocations',
  preset: ['finder'],
} as const

export function MoveLookupView(props: MoveLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
