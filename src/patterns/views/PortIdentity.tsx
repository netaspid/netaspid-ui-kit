import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortIdentityProps = CompositionProps

const definition = {
  name: 'PortIdentity',
  group: 'app-port',
  title: 'Item details | Maritime logistics',
  preset: ['identity'],
} as const

export function PortIdentityView(props: PortIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
