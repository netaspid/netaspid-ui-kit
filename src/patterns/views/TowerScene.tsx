import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Quality control of communications. Supply a profile. The change handler receives the workflow state. */
export type TowerSceneProps = WorkflowProps

const definition = {
  name: 'TowerScene',
  group: 'scenarios',
  title: 'Quality control of communications',
}

export function TowerSceneView(props: TowerSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
