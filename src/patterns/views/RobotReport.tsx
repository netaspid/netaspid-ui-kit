import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Robotics. Supply a profile with three objects and three stages. */
export type RobotReportProps = CompositionProps & ExportProps

const definition = {
  name: 'RobotReport',
  group: 'app-robot',
  title: 'Export report | Robotics',
  preset: ['report'],
} as const

export function RobotReportView(props: RobotReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
