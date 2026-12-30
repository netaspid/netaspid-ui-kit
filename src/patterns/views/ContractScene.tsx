import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Reconciliation of treaty wording. Supply a profile. The change handler receives the workflow state. */
export type ContractSceneProps = WorkflowProps

const definition = {
  name: 'ContractScene',
  group: 'scenarios',
  title: 'Reconciliation of treaty wording',
}

export function ContractSceneView(props: ContractSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
