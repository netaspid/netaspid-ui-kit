import { PatternHost } from '../Pattern'
import type { SceneProps } from '../contracts'
import { renderScene } from '../renderers'

/** Graph of implementation. The change handler receives the current scenario state. */
export type PipelineMonitorProps = SceneProps<'PipelineMonitor'>

const definition = {
  name: 'PipelineMonitor',
  group: 'scenarios',
  title: 'Graph of implementation',
}

export function PipelineMonitorView(props: PipelineMonitorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
