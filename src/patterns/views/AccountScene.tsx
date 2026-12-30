import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Set limits. Supply a profile. The change handler receives the workflow state. */
export type AccountSceneProps = WorkflowProps

const definition = {
  name: 'AccountScene',
  group: 'scenarios',
  title: 'Set limits',
}

export function AccountSceneView(props: AccountSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
