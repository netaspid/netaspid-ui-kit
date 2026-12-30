import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Moving the sprint task. Supply a profile. The change handler receives the workflow state. */
export type DevSceneProps = WorkflowProps

const definition = {
  name: 'DevScene',
  group: 'scenarios',
  title: 'Moving the sprint task',
}

export function DevSceneView(props: DevSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
