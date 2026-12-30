import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Editorial cycle. Supply a profile. The change handler receives the workflow state. */
export type ContentSceneProps = WorkflowProps

const definition = {
  name: 'ContentScene',
  group: 'scenarios',
  title: 'Editorial cycle',
}

export function ContentSceneView(props: ContentSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
