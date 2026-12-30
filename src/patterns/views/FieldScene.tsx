import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Brigade route. Supply a profile. The change handler receives the workflow state. */
export type FieldSceneProps = WorkflowProps

const definition = {
  name: 'FieldScene',
  group: 'scenarios',
  title: 'Brigade route',
}

export function FieldSceneView(props: FieldSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
