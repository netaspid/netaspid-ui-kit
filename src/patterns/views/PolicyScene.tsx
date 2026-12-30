import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Verification of the application. Supply a profile. The change handler receives the workflow state. */
export type PolicySceneProps = WorkflowProps

const definition = {
  name: 'PolicyScene',
  group: 'scenarios',
  title: 'Verification of the application',
}

export function PolicySceneView(props: PolicySceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
