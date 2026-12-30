import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Production. Supply a profile with three objects and three stages. */
export type WorkshopBookingProps = CompositionProps

const definition = {
  name: 'WorkshopBooking',
  group: 'app-workshop',
  title: 'Scheduled action | Production',
  preset: ['plan'],
} as const

export function WorkshopBookingView(props: WorkshopBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
