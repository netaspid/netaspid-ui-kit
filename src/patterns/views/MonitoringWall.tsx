import { PatternHost } from '../Pattern'
import type { ActionProps, SeriesProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Monitoring screen. Pass read and write samples with matching lengths. */
export type MonitoringWallProps = ActionProps & SeriesProps

const definition = {
  name: 'MonitoringWall',
  group: 'templates',
  title: 'Monitoring screen',
}

export function MonitoringWallView(props: MonitoringWallProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
