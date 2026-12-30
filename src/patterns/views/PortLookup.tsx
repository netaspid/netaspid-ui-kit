import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortLookupProps = CompositionProps

const definition = {
  name: 'PortLookup',
  group: 'app-port',
  title: 'Item lookup | Maritime logistics',
  preset: ['finder'],
} as const

export function PortLookupView(props: PortLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
