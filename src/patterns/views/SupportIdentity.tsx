import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Support. Supply a profile with three objects and three stages. */
export type SupportIdentityProps = CompositionProps

const definition = {
  name: 'SupportIdentity',
  group: 'app-support',
  title: 'Item details | Support',
  preset: ['identity'],
} as const

export function SupportIdentityView(props: SupportIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
