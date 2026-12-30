import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseChangesProps = CompositionProps

const definition = {
  name: 'LicenseChanges',
  group: 'app-license',
  title: 'Change preview | Subscriptions and licences',
  preset: ['audit'],
} as const

export function LicenseChangesView(props: LicenseChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
