import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseSelectionTotalProps = CompositionProps

const definition = {
  name: 'LicenseSelectionTotal',
  group: 'app-license',
  title: 'Selection total | Subscriptions and licences',
  preset: ['sum'],
} as const

export function LicenseSelectionTotalView(props: LicenseSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
