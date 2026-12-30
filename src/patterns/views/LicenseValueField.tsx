import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseValueFieldProps = CompositionProps

const definition = {
  name: 'LicenseValueField',
  group: 'app-license',
  title: 'Baseline deviation | Subscriptions and licences',
  preset: ['unit'],
} as const

export function LicenseValueFieldView(props: LicenseValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
