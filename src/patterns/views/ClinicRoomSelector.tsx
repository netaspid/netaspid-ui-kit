import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Premises / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicRoomSelectorProps = CompositionProps & NavigationProps

const definition = {
  name: 'ClinicRoomSelector',
  group: 'app-clinic',
  title: 'Premises | Enrollment in the clinic',
  preset: ['special4'],
} as const

export function ClinicRoomSelectorView(props: ClinicRoomSelectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
