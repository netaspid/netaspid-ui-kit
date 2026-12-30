import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Order from the kitchen. Supply a profile. The change handler receives the workflow state. */
export type MealSceneProps = WorkflowProps

const definition = {
  name: 'MealScene',
  group: 'scenarios',
  title: 'Order from the kitchen',
}

export function MealSceneView(props: MealSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
