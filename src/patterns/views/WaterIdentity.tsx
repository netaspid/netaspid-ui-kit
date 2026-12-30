import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Water supply. Supply a profile with three objects and three stages. */
export type WaterIdentityProps = CompositionProps

const definition = {
  name: 'WaterIdentity',
  group: 'app-water',
  title: 'Item details | Water supply',
  preset: ['identity'],
} as const

export function WaterIdentityView(props: WaterIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
