import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Grants. Supply a profile with three objects and three stages. */
export type GrantSignalProps = CompositionProps

const definition = {
  name: 'GrantSignal',
  group: 'app-grant',
  title: 'Analytics dashboard | Grants',
  preset: ['trend'],
} as const

export function GrantSignalView(props: GrantSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
