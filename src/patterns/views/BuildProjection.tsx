import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildProjectionProps = CompositionProps

const definition = {
  name: 'BuildProjection',
  group: 'app-build',
  title: 'Period forecast | Assembling systems',
  preset: ['forecast'],
} as const

export function BuildProjectionView(props: BuildProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
