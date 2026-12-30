import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Support. Supply a profile with three objects and three stages. */
export type SupportSignalProps = CompositionProps

const definition = {
  name: 'SupportSignal',
  group: 'app-support',
  title: 'Analytics dashboard | Support',
  preset: ['trend'],
} as const

export function SupportSignalView(props: SupportSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
