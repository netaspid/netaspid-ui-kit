import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Smart socket. */
export type OutletTileProps = ActionProps

const definition = {
  name: 'OutletTile',
  group: 'home',
  title: 'Smart socket',
}

export function OutletTileView(props: OutletTileProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
