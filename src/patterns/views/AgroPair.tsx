import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroPairProps = CompositionProps

const definition = {
  name: 'AgroPair',
  group: 'app-agro',
  title: 'Record comparison | Greenhouses',
  preset: ['compare'],
} as const

export function AgroPairView(props: AgroPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
