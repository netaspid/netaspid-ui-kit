import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Review of the drawings. Supply a profile. The change handler receives the workflow state. */
export type DesignSceneProps = WorkflowProps

const definition = {
  name: 'DesignScene',
  group: 'scenarios',
  title: 'Review of the drawings',
}

export function DesignSceneView(props: DesignSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
