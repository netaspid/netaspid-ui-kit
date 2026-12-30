import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Audience analysis. Supply a profile. The change handler receives the workflow state. */
export type StreamSceneProps = WorkflowProps

const definition = {
  name: 'StreamScene',
  group: 'scenarios',
  title: 'Audience analysis',
}

export function StreamSceneView(props: StreamSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
