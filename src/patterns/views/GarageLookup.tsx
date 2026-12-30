import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Autoservice. Supply a profile with three objects and three stages. */
export type GarageLookupProps = CompositionProps

const definition = {
  name: 'GarageLookup',
  group: 'app-garage',
  title: 'Item lookup | Autoservice',
  preset: ['finder'],
} as const

export function GarageLookupView(props: GarageLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
