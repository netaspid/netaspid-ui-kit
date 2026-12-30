import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderChart } from '../renderers'

/** Heat map. */
export type HeatmapProps = ActionProps

const definition = {
  name: 'Heatmap',
  group: 'charts',
  title: 'Heat map',
}

export function HeatmapView(props: HeatmapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
