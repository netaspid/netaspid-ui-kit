import { PatternHost } from '../Pattern'
import type { SceneProps } from '../contracts'
import { renderScene } from '../renderers'

/** Address board. The change handler receives the current scenario state. */
export type ServiceBoardProps = SceneProps<'ServiceBoard'>

const definition = {
  name: 'ServiceBoard',
  group: 'scenarios',
  title: 'Address board',
}

export function ServiceBoardView(props: ServiceBoardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
