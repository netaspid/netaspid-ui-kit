import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Designing. Supply a profile with three objects and three stages. */
export type DesignLookupProps = CompositionProps

const definition = {
  name: 'DesignLookup',
  group: 'app-design',
  title: 'Item lookup | Designing',
  preset: ['finder'],
} as const

export function DesignLookupView(props: DesignLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
