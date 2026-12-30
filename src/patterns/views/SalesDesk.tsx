import { PatternHost } from '../Pattern'
import type { SceneProps } from '../contracts'
import { renderScene } from '../renderers'

/** Transactions and contacts CRM. The change handler receives the current scenario state. */
export type SalesDeskProps = SceneProps<'SalesDesk'>

const definition = {
  name: 'SalesDesk',
  group: 'scenarios',
  title: 'Transactions and contacts CRM',
}

export function SalesDeskView(props: SalesDeskProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
