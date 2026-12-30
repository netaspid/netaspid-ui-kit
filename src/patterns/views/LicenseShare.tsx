import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseShareProps = CompositionProps

const definition = {
  name: 'LicenseShare',
  group: 'app-license',
  title: 'Metric breakdown | Subscriptions and licences',
  preset: ['split'],
} as const

export function LicenseShareView(props: LicenseShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
