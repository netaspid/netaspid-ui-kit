import { PatternHost } from '../Pattern'
import type { ActionProps, SeriesProps } from '../contracts'
import { renderChart } from '../renderers'

/** Crossroads. Pass read and write samples with matching lengths. */
export type CrosshairProps = ActionProps & SeriesProps

const definition = {
  name: 'Crosshair',
  group: 'charts',
  title: 'Crossroads',
}

export function CrosshairView(props: CrosshairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
