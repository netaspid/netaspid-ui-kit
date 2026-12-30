import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Grants. Supply a profile with three objects and three stages. */
export type GrantIdentityProps = CompositionProps

const definition = {
  name: 'GrantIdentity',
  group: 'app-grant',
  title: 'Item details | Grants',
  preset: ['identity'],
} as const

export function GrantIdentityView(props: GrantIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
