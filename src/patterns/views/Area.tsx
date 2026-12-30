import { PatternHost } from '../Pattern'
import type { ActionProps, SeriesProps } from '../contracts'
import { renderChart } from '../renderers'

/** Area. Pass read and write samples with matching lengths. */
export type AreaProps = ActionProps & SeriesProps

const definition = {
  name: 'Area',
  group: 'charts',
  title: 'Area',
}

export function AreaView(props: AreaProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
