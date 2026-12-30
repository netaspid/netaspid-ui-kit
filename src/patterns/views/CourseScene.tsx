import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Recruitment of a group for the course. Supply a profile. The change handler receives the workflow state. */
export type CourseSceneProps = WorkflowProps

const definition = {
  name: 'CourseScene',
  group: 'scenarios',
  title: 'Recruitment of a group for the course',
}

export function CourseSceneView(props: CourseSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
