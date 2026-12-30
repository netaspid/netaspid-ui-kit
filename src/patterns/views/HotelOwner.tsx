import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Hotels. Supply a profile with three objects and three stages. */
export type HotelOwnerProps = CompositionProps

const definition = {
  name: 'HotelOwner',
  group: 'app-hotel',
  title: 'Assignee selection | Hotels',
  preset: ['assign'],
} as const

export function HotelOwnerView(props: HotelOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
