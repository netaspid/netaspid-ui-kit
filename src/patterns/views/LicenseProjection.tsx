import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseProjectionProps = CompositionProps

const definition = {
  name: 'LicenseProjection',
  group: 'app-license',
  title: 'Period forecast | Subscriptions and licences',
  preset: ['forecast'],
} as const

export function LicenseProjectionView(props: LicenseProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
