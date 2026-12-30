import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Issue of circulation. Supply a profile. The change handler receives the workflow state. */
export type PrintSceneProps = WorkflowProps

const definition = {
  name: 'PrintScene',
  group: 'scenarios',
  title: 'Issue of circulation',
}

export function PrintSceneView(props: PrintSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
