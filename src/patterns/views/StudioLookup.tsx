import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Photo studios. Supply a profile with three objects and three stages. */
export type StudioLookupProps = CompositionProps

const definition = {
  name: 'StudioLookup',
  group: 'app-studio',
  title: 'Item lookup | Photo studios',
  preset: ['finder'],
} as const

export function StudioLookupView(props: StudioLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
