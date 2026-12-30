import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderChart } from '../renderers'

/** Point diagram. */
export type ScatterProps = ActionProps

const definition = {
  name: 'Scatter',
  group: 'charts',
  title: 'Point diagram',
}

export function ScatterView(props: ScatterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
