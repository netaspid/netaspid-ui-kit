import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Shipment of the lot. Supply a profile. The change handler receives the workflow state. */
export type CargoSceneProps = WorkflowProps

const definition = {
  name: 'CargoScene',
  group: 'scenarios',
  title: 'Shipment of the lot',
}

export function CargoSceneView(props: CargoSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
