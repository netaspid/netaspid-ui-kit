import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Point of issue. */
export type PickupPointProps = ActionProps

const definition = {
  name: 'PickupPoint',
  group: 'shop',
  title: 'Point of issue',
}

export function PickupPointView(props: PickupPointProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
