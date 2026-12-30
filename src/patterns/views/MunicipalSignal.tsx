import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalSignalProps = CompositionProps

const definition = {
  name: 'MunicipalSignal',
  group: 'app-municipal',
  title: 'Analytics dashboard | Urban services',
  preset: ['trend'],
} as const

export function MunicipalSignalView(props: MunicipalSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
