import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Grants. Supply a profile with three objects and three stages. */
export type GrantThresholdProps = CompositionProps

const definition = {
  name: 'GrantThreshold',
  group: 'app-grant',
  title: 'Threshold check | Grants',
  preset: ['limit'],
} as const

export function GrantThresholdView(props: GrantThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
