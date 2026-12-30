import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Cycle duration. Supply a profile. The change handler receives the workflow state. */
export type RobotSceneProps = WorkflowProps

const definition = {
  name: 'RobotScene',
  group: 'scenarios',
  title: 'Cycle duration',
}

export function RobotSceneView(props: RobotSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
