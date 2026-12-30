import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Flow control. Supply a profile. The change handler receives the workflow state. */
export type WaterSceneProps = WorkflowProps

const definition = {
  name: 'WaterScene',
  group: 'scenarios',
  title: 'Flow control',
}

export function WaterSceneView(props: WaterSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
