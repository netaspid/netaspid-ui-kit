import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Sales funnel. */
export type SalesFunnelProps = ActionProps

const definition = {
  name: 'SalesFunnel',
  group: 'crm',
  title: 'Sales funnel',
}

export function SalesFunnelView(props: SalesFunnelProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
