import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortProjectionProps = CompositionProps

const definition = {
  name: 'PortProjection',
  group: 'app-port',
  title: 'Period forecast | Maritime logistics',
  preset: ['forecast'],
} as const

export function PortProjectionView(props: PortProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
