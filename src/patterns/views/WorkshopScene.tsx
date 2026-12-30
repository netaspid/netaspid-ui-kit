import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Production assignment. Supply a profile. The change handler receives the workflow state. */
export type WorkshopSceneProps = WorkflowProps

const definition = {
  name: 'WorkshopScene',
  group: 'scenarios',
  title: 'Production assignment',
}

export function WorkshopSceneView(props: WorkshopSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
