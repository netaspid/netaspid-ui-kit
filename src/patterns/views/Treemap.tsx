import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderChart } from '../renderers'

/** Volume map. */
export type TreemapProps = ActionProps

const definition = {
  name: 'Treemap',
  group: 'charts',
  title: 'Volume map',
}

export function TreemapView(props: TreemapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
