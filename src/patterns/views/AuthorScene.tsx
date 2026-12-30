import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Verification of the manuscript. Supply a profile. The change handler receives the workflow state. */
export type AuthorSceneProps = WorkflowProps

const definition = {
  name: 'AuthorScene',
  group: 'scenarios',
  title: 'Verification of the manuscript',
}

export function AuthorSceneView(props: AuthorSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
