import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroSignalProps = CompositionProps

const definition = {
  name: 'AgroSignal',
  group: 'app-agro',
  title: 'Analytics dashboard | Greenhouses',
  preset: ['trend'],
} as const

export function AgroSignalView(props: AgroSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
