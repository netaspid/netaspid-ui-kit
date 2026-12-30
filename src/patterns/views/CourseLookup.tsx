import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Online learning. Supply a profile with three objects and three stages. */
export type CourseLookupProps = CompositionProps

const definition = {
  name: 'CourseLookup',
  group: 'app-course',
  title: 'Item lookup | Online learning',
  preset: ['finder'],
} as const

export function CourseLookupView(props: CourseLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
