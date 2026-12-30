import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortShareProps = CompositionProps

const definition = {
  name: 'PortShare',
  group: 'app-port',
  title: 'Metric breakdown | Maritime logistics',
  preset: ['split'],
} as const

export function PortShareView(props: PortShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
