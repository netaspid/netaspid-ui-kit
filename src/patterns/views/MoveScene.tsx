import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Transport of property. Supply a profile. The change handler receives the workflow state. */
export type MoveSceneProps = WorkflowProps

const definition = {
  name: 'MoveScene',
  group: 'scenarios',
  title: 'Transport of property',
}

export function MoveSceneView(props: MoveSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
