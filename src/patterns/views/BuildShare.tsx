import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildShareProps = CompositionProps

const definition = {
  name: 'BuildShare',
  group: 'app-build',
  title: 'Metric breakdown | Assembling systems',
  preset: ['split'],
} as const

export function BuildShareView(props: BuildShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
