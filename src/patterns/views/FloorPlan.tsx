import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Plan of premises. */
export type FloorPlanProps = ActionProps

const definition = {
  name: 'FloorPlan',
  group: 'home',
  title: 'Plan of premises',
}

export function FloorPlanView(props: FloorPlanProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
