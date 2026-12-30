import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroLookupProps = CompositionProps

const definition = {
  name: 'AgroLookup',
  group: 'app-agro',
  title: 'Item lookup | Greenhouses',
  preset: ['finder'],
} as const

export function AgroLookupView(props: AgroLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
