import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseThresholdProps = CompositionProps

const definition = {
  name: 'LicenseThreshold',
  group: 'app-license',
  title: 'Threshold check | Subscriptions and licences',
  preset: ['limit'],
} as const

export function LicenseThresholdView(props: LicenseThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
