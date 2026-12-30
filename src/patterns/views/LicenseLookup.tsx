import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseLookupProps = CompositionProps

const definition = {
  name: 'LicenseLookup',
  group: 'app-license',
  title: 'Item lookup | Subscriptions and licences',
  preset: ['finder'],
} as const

export function LicenseLookupView(props: LicenseLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
