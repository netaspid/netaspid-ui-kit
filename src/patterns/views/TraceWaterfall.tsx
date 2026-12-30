import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Tracing of the request. */
export type TraceWaterfallProps = ActionProps

const definition = {
  name: 'TraceWaterfall',
  group: 'monitoring',
  title: 'Tracing of the request',
}

export function TraceWaterfallView(props: TraceWaterfallProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
