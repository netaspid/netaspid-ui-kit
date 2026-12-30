import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalThresholdProps = CompositionProps

const definition = {
  name: 'MunicipalThreshold',
  group: 'app-municipal',
  title: 'Threshold check | Urban services',
  preset: ['limit'],
} as const

export function MunicipalThresholdView(props: MunicipalThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
