import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Map of services. */
export type ServiceMapProps = ActionProps

const definition = {
  name: 'ServiceMap',
  group: 'monitoring',
  title: 'Map of services',
}

export function ServiceMapView(props: ServiceMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
