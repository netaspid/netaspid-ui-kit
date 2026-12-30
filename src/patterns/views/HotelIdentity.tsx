import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Hotels. Supply a profile with three objects and three stages. */
export type HotelIdentityProps = CompositionProps

const definition = {
  name: 'HotelIdentity',
  group: 'app-hotel',
  title: 'Item details | Hotels',
  preset: ['identity'],
} as const

export function HotelIdentityView(props: HotelIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
