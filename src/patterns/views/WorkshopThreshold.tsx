import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Production. Supply a profile with three objects and three stages. */
export type WorkshopThresholdProps = CompositionProps

const definition = {
  name: 'WorkshopThreshold',
  group: 'app-workshop',
  title: 'Threshold check | Production',
  preset: ['limit'],
} as const

export function WorkshopThresholdView(props: WorkshopThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
