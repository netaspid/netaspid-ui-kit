import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseChecklistProps = CompositionProps

const definition = {
  name: 'LicenseChecklist',
  group: 'app-license',
  title: 'Completeness check | Subscriptions and licences',
  preset: ['quality'],
} as const

export function LicenseChecklistView(props: LicenseChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
