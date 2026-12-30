import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Banking. Supply a profile with three objects and three stages. */
export type AccountRelationProps = CompositionProps

const definition = {
  name: 'AccountRelation',
  group: 'app-account',
  title: 'Related item | Banking',
  preset: ['relation'],
} as const

export function AccountRelationView(props: AccountRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
