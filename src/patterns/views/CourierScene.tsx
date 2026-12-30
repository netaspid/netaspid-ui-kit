import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** A courier flight. Supply a profile. The change handler receives the workflow state. */
export type CourierSceneProps = WorkflowProps

const definition = {
  name: 'CourierScene',
  group: 'scenarios',
  title: 'A courier flight',
}

export function CourierSceneView(props: CourierSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
