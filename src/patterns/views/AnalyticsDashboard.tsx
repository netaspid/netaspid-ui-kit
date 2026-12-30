import { PatternHost } from '../Pattern'
import type { ActionProps, SeriesProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Analytics. Pass read and write samples with matching lengths. */
export type AnalyticsDashboardProps = ActionProps & SeriesProps

const definition = {
  name: 'AnalyticsDashboard',
  group: 'templates',
  title: 'Analytics',
}

export function AnalyticsDashboardView(props: AnalyticsDashboardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
