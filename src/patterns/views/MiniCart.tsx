import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Mini basket. */
export type MiniCartProps = ActionProps

const definition = {
  name: 'MiniCart',
  group: 'shop',
  title: 'Mini basket',
}

export function MiniCartView(props: MiniCartProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
