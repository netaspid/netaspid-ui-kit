import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildSelectionTotalProps = CompositionProps

const definition = {
  name: 'BuildSelectionTotal',
  group: 'app-build',
  title: 'Selection total | Assembling systems',
  preset: ['sum'],
} as const

export function BuildSelectionTotalView(props: BuildSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
