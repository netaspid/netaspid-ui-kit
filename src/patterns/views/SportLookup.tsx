import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Sports clubs. Supply a profile with three objects and three stages. */
export type SportLookupProps = CompositionProps

const definition = {
  name: 'SportLookup',
  group: 'app-sport',
  title: 'Item lookup | Sports clubs',
  preset: ['finder'],
} as const

export function SportLookupView(props: SportLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
