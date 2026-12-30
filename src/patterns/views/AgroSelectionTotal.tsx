import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroSelectionTotalProps = CompositionProps

const definition = {
  name: 'AgroSelectionTotal',
  group: 'app-agro',
  title: 'Selection total | Greenhouses',
  preset: ['sum'],
} as const

export function AgroSelectionTotalView(props: AgroSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
