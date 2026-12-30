import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Hotels. Supply a profile with three objects and three stages. */
export type HotelStatusActionProps = CompositionProps

const definition = {
  name: 'HotelStatusAction',
  group: 'app-hotel',
  title: 'Status action | Hotels',
  preset: ['action'],
} as const

export function HotelStatusActionView(props: HotelStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
