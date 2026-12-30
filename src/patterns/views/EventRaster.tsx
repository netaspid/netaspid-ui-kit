import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Map of events. Override the default label through props. */
export type EventRasterProps = ControlProps & LabelProps

const definition = {
  name: 'EventRaster',
  group: 'charts',
  title: 'Map of events',
  preset: ['raster', 'Events', []],
} as const

export function EventRasterView(props: EventRasterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
