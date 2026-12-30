import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Development of software. Supply a profile with three objects and three stages. */
export type DevShareProps = CompositionProps

const definition = {
  name: 'DevShare',
  group: 'app-dev',
  title: 'Metric breakdown | Development of software',
  preset: ['split'],
} as const

export function DevShareView(props: DevShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
