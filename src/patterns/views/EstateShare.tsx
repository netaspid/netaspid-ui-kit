import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Real estate. Supply a profile with three objects and three stages. */
export type EstateShareProps = CompositionProps

const definition = {
  name: 'EstateShare',
  group: 'app-estate',
  title: 'Metric breakdown | Real estate',
  preset: ['split'],
} as const

export function EstateShareView(props: EstateShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
