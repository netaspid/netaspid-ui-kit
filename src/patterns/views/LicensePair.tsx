import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicensePairProps = CompositionProps

const definition = {
  name: 'LicensePair',
  group: 'app-license',
  title: 'Record comparison | Subscriptions and licences',
  preset: ['compare'],
} as const

export function LicensePairView(props: LicensePairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
