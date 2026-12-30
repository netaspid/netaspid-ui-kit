import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Distribution of contributions. Supply a profile. The change handler receives the workflow state. */
export type FundSceneProps = WorkflowProps

const definition = {
  name: 'FundScene',
  group: 'scenarios',
  title: 'Distribution of contributions',
}

export function FundSceneView(props: FundSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
