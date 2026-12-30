import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Package in stock. Supply a profile. The change handler receives the workflow state. */
export type FulfillSceneProps = WorkflowProps

const definition = {
  name: 'FulfillScene',
  group: 'scenarios',
  title: 'Package in stock',
}

export function FulfillSceneView(props: FulfillSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
