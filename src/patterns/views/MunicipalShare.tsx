import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalShareProps = CompositionProps

const definition = {
  name: 'MunicipalShare',
  group: 'app-municipal',
  title: 'Metric breakdown | Urban services',
  preset: ['split'],
} as const

export function MunicipalShareView(props: MunicipalShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
