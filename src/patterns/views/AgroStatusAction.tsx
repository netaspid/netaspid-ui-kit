import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroStatusActionProps = CompositionProps

const definition = {
  name: 'AgroStatusAction',
  group: 'app-agro',
  title: 'Status action | Greenhouses',
  preset: ['action'],
} as const

export function AgroStatusActionView(props: AgroStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
