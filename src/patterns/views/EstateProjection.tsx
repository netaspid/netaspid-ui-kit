import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Real estate. Supply a profile with three objects and three stages. */
export type EstateProjectionProps = CompositionProps

const definition = {
  name: 'EstateProjection',
  group: 'app-estate',
  title: 'Period forecast | Real estate',
  preset: ['forecast'],
} as const

export function EstateProjectionView(props: EstateProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
