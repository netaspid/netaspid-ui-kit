import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Transportation. Supply a profile with three objects and three stages. */
export type CargoThresholdProps = CompositionProps

const definition = {
  name: 'CargoThreshold',
  group: 'app-cargo',
  title: 'Threshold check | Transportation',
  preset: ['limit'],
} as const

export function CargoThresholdView(props: CargoThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
