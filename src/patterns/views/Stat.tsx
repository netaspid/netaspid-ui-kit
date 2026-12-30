import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderChart } from '../renderers'

/** Meaning of the metric. */
export type StatProps = ActionProps

const definition = {
  name: 'Stat',
  group: 'charts',
  title: 'Meaning of the metric',
}

export function StatView(props: StatProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
