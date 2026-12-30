import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroIdentityProps = CompositionProps

const definition = {
  name: 'AgroIdentity',
  group: 'app-agro',
  title: 'Item details | Greenhouses',
  preset: ['identity'],
} as const

export function AgroIdentityView(props: AgroIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
