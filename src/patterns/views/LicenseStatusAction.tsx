import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseStatusActionProps = CompositionProps

const definition = {
  name: 'LicenseStatusAction',
  group: 'app-license',
  title: 'Status action | Subscriptions and licences',
  preset: ['action'],
} as const

export function LicenseStatusActionView(props: LicenseStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
