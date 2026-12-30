import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalChecklistProps = CompositionProps

const definition = {
  name: 'MunicipalChecklist',
  group: 'app-municipal',
  title: 'Completeness check | Urban services',
  preset: ['quality'],
} as const

export function MunicipalChecklistView(props: MunicipalChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
