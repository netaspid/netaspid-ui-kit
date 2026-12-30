import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseIdentityProps = CompositionProps

const definition = {
  name: 'LicenseIdentity',
  group: 'app-license',
  title: 'Item details | Subscriptions and licences',
  preset: ['identity'],
} as const

export function LicenseIdentityView(props: LicenseIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
