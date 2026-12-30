import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Exit of staff member. Supply a profile. The change handler receives the workflow state. */
export type OnboardSceneProps = WorkflowProps

const definition = {
  name: 'OnboardScene',
  group: 'scenarios',
  title: 'Exit of staff member',
}

export function OnboardSceneView(props: OnboardSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
