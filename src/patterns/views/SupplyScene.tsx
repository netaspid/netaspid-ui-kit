import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Restocking. Supply a profile. The change handler receives the workflow state. */
export type SupplySceneProps = WorkflowProps

const definition = {
  name: 'SupplyScene',
  group: 'scenarios',
  title: 'Restocking',
}

export function SupplySceneView(props: SupplySceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
