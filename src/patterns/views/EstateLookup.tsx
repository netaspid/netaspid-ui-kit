import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Real estate. Supply a profile with three objects and three stages. */
export type EstateLookupProps = CompositionProps

const definition = {
  name: 'EstateLookup',
  group: 'app-estate',
  title: 'Item lookup | Real estate',
  preset: ['finder'],
} as const

export function EstateLookupView(props: EstateLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
