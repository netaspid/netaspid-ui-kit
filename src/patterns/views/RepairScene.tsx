import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Workshop acceptance. Supply a profile. The change handler receives the workflow state. */
export type RepairSceneProps = WorkflowProps

const definition = {
  name: 'RepairScene',
  group: 'scenarios',
  title: 'Workshop acceptance',
}

export function RepairSceneView(props: RepairSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
