import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Transportation. Supply a profile with three objects and three stages. */
export type CargoStatusActionProps = CompositionProps

const definition = {
  name: 'CargoStatusAction',
  group: 'app-cargo',
  title: 'Status action | Transportation',
  preset: ['action'],
} as const

export function CargoStatusActionView(props: CargoStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
