import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Assembly time. Supply a profile. The change handler receives the workflow state. */
export type BuildSceneProps = WorkflowProps

const definition = {
  name: 'BuildScene',
  group: 'scenarios',
  title: 'Assembly time',
}

export function BuildSceneView(props: BuildSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
