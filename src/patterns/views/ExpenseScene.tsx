import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Audit of expenditures. Supply a profile. The change handler receives the workflow state. */
export type ExpenseSceneProps = WorkflowProps

const definition = {
  name: 'ExpenseScene',
  group: 'scenarios',
  title: 'Audit of expenditures',
}

export function ExpenseSceneView(props: ExpenseSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
