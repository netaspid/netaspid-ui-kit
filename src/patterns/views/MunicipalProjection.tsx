import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalProjectionProps = CompositionProps

const definition = {
  name: 'MunicipalProjection',
  group: 'app-municipal',
  title: 'Period forecast | Urban services',
  preset: ['forecast'],
} as const

export function MunicipalProjectionView(props: MunicipalProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
