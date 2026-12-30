import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Processing of the city application. Supply a profile. The change handler receives the workflow state. */
export type MunicipalSceneProps = WorkflowProps

const definition = {
  name: 'MunicipalScene',
  group: 'scenarios',
  title: 'Processing of the city application',
}

export function MunicipalSceneView(props: MunicipalSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
