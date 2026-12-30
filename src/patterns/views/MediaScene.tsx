import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Showing plan. Supply a profile. The change handler receives the workflow state. */
export type MediaSceneProps = WorkflowProps

const definition = {
  name: 'MediaScene',
  group: 'scenarios',
  title: 'Showing plan',
}

export function MediaSceneView(props: MediaSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
