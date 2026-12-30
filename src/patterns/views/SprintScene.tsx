import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Load balance. Supply a profile. The change handler receives the workflow state. */
export type SprintSceneProps = WorkflowProps

const definition = {
  name: 'SprintScene',
  group: 'scenarios',
  title: 'Load balance',
}

export function SprintSceneView(props: SprintSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
