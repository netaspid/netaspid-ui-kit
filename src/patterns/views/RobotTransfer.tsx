import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Robotics. Supply a profile with three objects and three stages. */
export type RobotTransferProps = CompositionProps

const definition = {
  name: 'RobotTransfer',
  group: 'app-robot',
  title: 'Ownership transfer | Robotics',
  preset: ['handoff'],
} as const

export function RobotTransferView(props: RobotTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
