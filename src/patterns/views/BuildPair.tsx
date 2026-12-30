import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildPairProps = CompositionProps

const definition = {
  name: 'BuildPair',
  group: 'app-build',
  title: 'Record comparison | Assembling systems',
  preset: ['compare'],
} as const

export function BuildPairView(props: BuildPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
