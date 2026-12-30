import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Monitoring of markings. Supply a profile. The change handler receives the workflow state. */
export type DatasetSceneProps = WorkflowProps

const definition = {
  name: 'DatasetScene',
  group: 'scenarios',
  title: 'Monitoring of markings',
}

export function DatasetSceneView(props: DatasetSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
