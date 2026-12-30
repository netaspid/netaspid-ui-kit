import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Grants. Supply a profile with three objects and three stages. */
export type GrantShareProps = CompositionProps

const definition = {
  name: 'GrantShare',
  group: 'app-grant',
  title: 'Metric breakdown | Grants',
  preset: ['split'],
} as const

export function GrantShareView(props: GrantShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
