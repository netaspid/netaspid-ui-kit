import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderChart } from '../renderers'

/** Annular diagram. */
export type DonutProps = ActionProps

const definition = {
  name: 'Donut',
  group: 'charts',
  title: 'Annular diagram',
}

export function DonutView(props: DonutProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
