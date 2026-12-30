import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Testimony analysis. Supply a profile. The change handler receives the workflow state. */
export type AirSceneProps = WorkflowProps

const definition = {
  name: 'AirScene',
  group: 'scenarios',
  title: 'Testimony analysis',
}

export function AirSceneView(props: AirSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
