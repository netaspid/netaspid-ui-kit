import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseRelationProps = CompositionProps

const definition = {
  name: 'LicenseRelation',
  group: 'app-license',
  title: 'Related item | Subscriptions and licences',
  preset: ['relation'],
} as const

export function LicenseRelationView(props: LicenseRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
