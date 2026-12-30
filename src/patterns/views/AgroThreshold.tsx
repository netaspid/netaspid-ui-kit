import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroThresholdProps = CompositionProps

const definition = {
  name: 'AgroThreshold',
  group: 'app-agro',
  title: 'Threshold check | Greenhouses',
  preset: ['limit'],
} as const

export function AgroThresholdView(props: AgroThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
