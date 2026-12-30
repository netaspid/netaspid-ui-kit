import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Sports clubs. Supply a profile with three objects and three stages. */
export type SportPairProps = CompositionProps

const definition = {
  name: 'SportPair',
  group: 'app-sport',
  title: 'Record comparison | Sports clubs',
  preset: ['compare'],
} as const

export function SportPairView(props: SportPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
