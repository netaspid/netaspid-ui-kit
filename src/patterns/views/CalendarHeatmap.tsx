import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Calendar activity. Override the default label through props. */
export type CalendarHeatmapProps = ControlProps & LabelProps

const definition = {
  name: 'CalendarHeatmap',
  group: 'charts',
  title: 'Calendar activity',
  preset: ['calendarHeat', 'Visits', []],
} as const

export function CalendarHeatmapView(props: CalendarHeatmapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
