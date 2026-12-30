import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Review of the application. Supply a profile. The change handler receives the workflow state. */
export type GrantSceneProps = WorkflowProps

const definition = {
  name: 'GrantScene',
  group: 'scenarios',
  title: 'Review of the application',
}

export function GrantSceneView(props: GrantSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
