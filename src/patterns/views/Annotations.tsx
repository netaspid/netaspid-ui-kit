import { PatternHost } from '../Pattern'
import type { ActionProps, SeriesProps } from '../contracts'
import { renderChart } from '../renderers'

/** Annotations. Pass read and write samples with matching lengths. */
export type AnnotationsProps = ActionProps & SeriesProps

const definition = {
  name: 'Annotations',
  group: 'charts',
  title: 'Annotations',
}

export function AnnotationsView(props: AnnotationsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
