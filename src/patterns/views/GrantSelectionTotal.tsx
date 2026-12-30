import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Grants. Supply a profile with three objects and three stages. */
export type GrantSelectionTotalProps = CompositionProps

const definition = {
  name: 'GrantSelectionTotal',
  group: 'app-grant',
  title: 'Selection total | Grants',
  preset: ['sum'],
} as const

export function GrantSelectionTotalView(props: GrantSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
