import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Transshipment. Supply a profile. The change handler receives the workflow state. */
export type PortSceneProps = WorkflowProps

const definition = {
  name: 'PortScene',
  group: 'scenarios',
  title: 'Transshipment',
}

export function PortSceneView(props: PortSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
