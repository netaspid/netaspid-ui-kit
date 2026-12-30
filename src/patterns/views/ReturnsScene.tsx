import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Return of goods. Supply a profile. The change handler receives the workflow state. */
export type ReturnsSceneProps = WorkflowProps

const definition = {
  name: 'ReturnsScene',
  group: 'scenarios',
  title: 'Return of goods',
}

export function ReturnsSceneView(props: ReturnsSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
