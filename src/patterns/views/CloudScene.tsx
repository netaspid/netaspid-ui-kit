import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Project quota. Supply a profile. The change handler receives the workflow state. */
export type CloudSceneProps = WorkflowProps

const definition = {
  name: 'CloudScene',
  group: 'scenarios',
  title: 'Project quota',
}

export function CloudSceneView(props: CloudSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
