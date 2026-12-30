import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Development of software. Supply a profile with three objects and three stages. */
export type DevLookupProps = CompositionProps

const definition = {
  name: 'DevLookup',
  group: 'app-dev',
  title: 'Item lookup | Development of software',
  preset: ['finder'],
} as const

export function DevLookupView(props: DevLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
