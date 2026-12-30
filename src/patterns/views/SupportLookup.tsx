import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Support. Supply a profile with three objects and three stages. */
export type SupportLookupProps = CompositionProps

const definition = {
  name: 'SupportLookup',
  group: 'app-support',
  title: 'Item lookup | Support',
  preset: ['finder'],
} as const

export function SupportLookupView(props: SupportLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
