import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitBookingProps = CompositionProps

const definition = {
  name: 'RecruitBooking',
  group: 'app-recruit',
  title: 'Scheduled action | Staff selection',
  preset: ['plan'],
} as const

export function RecruitBookingView(props: RecruitBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
