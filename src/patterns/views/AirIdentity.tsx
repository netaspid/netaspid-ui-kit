import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Air quality. Supply a profile with three objects and three stages. */
export type AirIdentityProps = CompositionProps

const definition = {
  name: 'AirIdentity',
  group: 'app-air',
  title: 'Item details | Air quality',
  preset: ['identity'],
} as const

export function AirIdentityView(props: AirIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
