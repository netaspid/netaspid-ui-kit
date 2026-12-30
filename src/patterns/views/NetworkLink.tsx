import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderEquipment } from '../renderers'

/** Connection. */
export type NetworkLinkProps = ActionProps

const definition = {
  name: 'NetworkLink',
  group: 'infrastructure',
  title: 'Connection',
}

export function NetworkLinkView(props: NetworkLinkProps) {
  return <PatternHost definition={definition} inputs={props} render={renderEquipment} />
}
