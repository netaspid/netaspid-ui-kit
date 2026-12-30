import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildLookupProps = CompositionProps

const definition = {
  name: 'BuildLookup',
  group: 'app-build',
  title: 'Item lookup | Assembling systems',
  preset: ['finder'],
} as const

export function BuildLookupView(props: BuildLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
