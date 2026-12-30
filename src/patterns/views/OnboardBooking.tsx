import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardBookingProps = CompositionProps

const definition = {
  name: 'OnboardBooking',
  group: 'app-onboard',
  title: 'Scheduled action | Staff adaptation',
  preset: ['plan'],
} as const

export function OnboardBookingView(props: OnboardBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
