import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Distribution of funds. Supply a profile. The change handler receives the workflow state. */
export type BudgetSceneProps = WorkflowProps

const definition = {
  name: 'BudgetScene',
  group: 'scenarios',
  title: 'Distribution of funds',
}

export function BudgetSceneView(props: BudgetSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
