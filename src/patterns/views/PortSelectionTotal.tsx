import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortSelectionTotalProps = CompositionProps

const definition = {
  name: 'PortSelectionTotal',
  group: 'app-port',
  title: 'Selection total | Maritime logistics',
  preset: ['sum'],
} as const

export function PortSelectionTotalView(props: PortSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
