import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Humidity control. Supply a profile. The change handler receives the workflow state. */
export type AgroSceneProps = WorkflowProps

const definition = {
  name: 'AgroScene',
  group: 'scenarios',
  title: 'Humidity control',
}

export function AgroSceneView(props: AgroSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
