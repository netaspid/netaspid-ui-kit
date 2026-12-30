import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalStageFacetProps = CompositionProps

const definition = {
  name: 'MunicipalStageFacet',
  group: 'app-municipal',
  title: 'Stage filter | Urban services',
  preset: ['facet'],
} as const

export function MunicipalStageFacetView(props: MunicipalStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
