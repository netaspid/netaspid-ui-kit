import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseOwnerProps = CompositionProps

const definition = {
  name: 'LicenseOwner',
  group: 'app-license',
  title: 'Assignee selection | Subscriptions and licences',
  preset: ['assign'],
} as const

export function LicenseOwnerView(props: LicenseOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
