import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Structure / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseCapacitySegmentsProps = CompositionProps & NavigationProps

const definition = {
  name: 'LicenseCapacitySegments',
  group: 'app-license',
  title: 'Structure | Subscriptions and licences',
  preset: ['special3'],
} as const

export function LicenseCapacitySegmentsView(props: LicenseCapacitySegmentsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
