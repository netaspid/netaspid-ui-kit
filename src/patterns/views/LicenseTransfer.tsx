import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseTransferProps = CompositionProps

const definition = {
  name: 'LicenseTransfer',
  group: 'app-license',
  title: 'Ownership transfer | Subscriptions and licences',
  preset: ['handoff'],
} as const

export function LicenseTransferView(props: LicenseTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
