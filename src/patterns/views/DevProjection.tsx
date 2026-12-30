import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Development of software. Supply a profile with three objects and three stages. */
export type DevProjectionProps = CompositionProps

const definition = {
  name: 'DevProjection',
  group: 'app-dev',
  title: 'Period forecast | Development of software',
  preset: ['forecast'],
} as const

export function DevProjectionView(props: DevProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
