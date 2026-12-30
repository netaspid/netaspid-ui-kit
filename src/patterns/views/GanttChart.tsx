import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Gantt chart. Override the default label through props. */
export type GanttChartProps = ControlProps & LabelProps

const definition = {
  name: 'GanttChart',
  group: 'charts',
  title: 'Gantt chart',
  preset: ['gantt', 'Deadline', []],
} as const

export function GanttChartView(props: GanttChartProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
