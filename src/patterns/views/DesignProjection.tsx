import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Designing. Supply a profile with three objects and three stages. */
export type DesignProjectionProps = CompositionProps

const definition = {
  name: 'DesignProjection',
  group: 'app-design',
  title: 'Period forecast | Designing',
  preset: ['forecast'],
} as const

export function DesignProjectionView(props: DesignProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
