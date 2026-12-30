import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Autoservice. Supply a profile with three objects and three stages. */
export type GarageIdentityProps = CompositionProps

const definition = {
  name: 'GarageIdentity',
  group: 'app-garage',
  title: 'Item details | Autoservice',
  preset: ['identity'],
} as const

export function GarageIdentityView(props: GarageIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
