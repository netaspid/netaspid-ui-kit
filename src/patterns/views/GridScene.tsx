import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Peak load analysis. Supply a profile. The change handler receives the workflow state. */
export type GridSceneProps = WorkflowProps

const definition = {
  name: 'GridScene',
  group: 'scenarios',
  title: 'Peak load analysis',
}

export function GridSceneView(props: GridSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
