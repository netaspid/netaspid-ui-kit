import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Printing. Supply a profile with three objects and three stages. */
export type PrintRankProps = CompositionProps

const definition = {
  name: 'PrintRank',
  group: 'app-print',
  title: 'Ranking | Printing',
  preset: ['rank'],
} as const

export function PrintRankView(props: PrintRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
