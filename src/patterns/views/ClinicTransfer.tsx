import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicTransferProps = CompositionProps

const definition = {
  name: 'ClinicTransfer',
  group: 'app-clinic',
  title: 'Ownership transfer | Enrollment in the clinic',
  preset: ['handoff'],
} as const

export function ClinicTransferView(props: ClinicTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
