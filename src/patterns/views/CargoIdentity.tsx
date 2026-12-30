import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Transportation. Supply a profile with three objects and three stages. */
export type CargoIdentityProps = CompositionProps

const definition = {
  name: 'CargoIdentity',
  group: 'app-cargo',
  title: 'Item details | Transportation',
  preset: ['identity'],
} as const

export function CargoIdentityView(props: CargoIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
