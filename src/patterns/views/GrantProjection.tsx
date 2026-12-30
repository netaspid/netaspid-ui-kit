import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Grants. Supply a profile with three objects and three stages. */
export type GrantProjectionProps = CompositionProps

const definition = {
  name: 'GrantProjection',
  group: 'app-grant',
  title: 'Period forecast | Grants',
  preset: ['forecast'],
} as const

export function GrantProjectionView(props: GrantProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
