import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Printing. Supply a profile with three objects and three stages. */
export type PrintRuleProps = CompositionProps

const definition = {
  name: 'PrintRule',
  group: 'app-print',
  title: 'Selection rule | Printing',
  preset: ['filter'],
} as const

export function PrintRuleView(props: PrintRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
