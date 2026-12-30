import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Display of the object. Supply a profile. The change handler receives the workflow state. */
export type EstateSceneProps = WorkflowProps

const definition = {
  name: 'EstateScene',
  group: 'scenarios',
  title: 'Display of the object',
}

export function EstateSceneView(props: EstateSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
