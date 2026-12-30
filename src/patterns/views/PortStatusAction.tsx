import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortStatusActionProps = CompositionProps

const definition = {
  name: 'PortStatusAction',
  group: 'app-port',
  title: 'Status action | Maritime logistics',
  preset: ['action'],
} as const

export function PortStatusActionView(props: PortStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
