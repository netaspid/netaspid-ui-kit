import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Grants. Supply a profile with three objects and three stages. */
export type GrantStatusActionProps = CompositionProps

const definition = {
  name: 'GrantStatusAction',
  group: 'app-grant',
  title: 'Status action | Grants',
  preset: ['action'],
} as const

export function GrantStatusActionView(props: GrantStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
