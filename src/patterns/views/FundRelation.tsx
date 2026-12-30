import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Charity. Supply a profile with three objects and three stages. */
export type FundRelationProps = CompositionProps

const definition = {
  name: 'FundRelation',
  group: 'app-fund',
  title: 'Related item | Charity',
  preset: ['relation'],
} as const

export function FundRelationView(props: FundRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
