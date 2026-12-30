import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseStageMapProps = CompositionProps

const definition = {
  name: 'LicenseStageMap',
  group: 'app-license',
  title: 'Transition matrix | Subscriptions and licences',
  preset: ['matrix'],
} as const

export function LicenseStageMapView(props: LicenseStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
