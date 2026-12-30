import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Grants. Supply a profile with three objects and three stages. */
export type GrantPairProps = CompositionProps

const definition = {
  name: 'GrantPair',
  group: 'app-grant',
  title: 'Record comparison | Grants',
  preset: ['compare'],
} as const

export function GrantPairView(props: GrantPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
