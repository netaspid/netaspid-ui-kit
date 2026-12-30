import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseSignalProps = CompositionProps

const definition = {
  name: 'LicenseSignal',
  group: 'app-license',
  title: 'Analytics dashboard | Subscriptions and licences',
  preset: ['trend'],
} as const

export function LicenseSignalView(props: LicenseSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
