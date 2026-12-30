import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** History / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroEventRibbonProps = CompositionProps & NavigationProps

const definition = {
  name: 'AgroEventRibbon',
  group: 'app-agro',
  title: 'History | Greenhouses',
  preset: ['special3'],
} as const

export function AgroEventRibbonView(props: AgroEventRibbonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
