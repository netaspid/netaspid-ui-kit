import { PatternHost } from '../Pattern'
import type { SceneProps, SeriesProps, ExportProps } from '../contracts'
import { renderScene } from '../renderers'

/** Dashboard designer. The change handler receives the current scenario state. Pass read and write samples with matching lengths. */
export type DashboardStudioProps = SceneProps<'DashboardStudio'> & SeriesProps & ExportProps

const definition = {
  name: 'DashboardStudio',
  group: 'scenarios',
  title: 'Dashboard designer',
}

export function DashboardStudioView(props: DashboardStudioProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
