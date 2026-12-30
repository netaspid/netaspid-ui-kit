import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsLookupProps = CompositionProps

const definition = {
  name: 'ReturnsLookup',
  group: 'app-returns',
  title: 'Item lookup | Reverse logistics',
  preset: ['finder'],
} as const

export function ReturnsLookupView(props: ReturnsLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
