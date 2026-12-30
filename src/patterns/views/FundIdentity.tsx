import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Charity. Supply a profile with three objects and three stages. */
export type FundIdentityProps = CompositionProps

const definition = {
  name: 'FundIdentity',
  group: 'app-fund',
  title: 'Item details | Charity',
  preset: ['identity'],
} as const

export function FundIdentityView(props: FundIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
