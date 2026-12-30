import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Grants. Supply a profile with three objects and three stages. */
export type GrantLookupProps = CompositionProps

const definition = {
  name: 'GrantLookup',
  group: 'app-grant',
  title: 'Item lookup | Grants',
  preset: ['finder'],
} as const

export function GrantLookupView(props: GrantLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
