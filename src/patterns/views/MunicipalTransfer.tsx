import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalTransferProps = CompositionProps

const definition = {
  name: 'MunicipalTransfer',
  group: 'app-municipal',
  title: 'Ownership transfer | Urban services',
  preset: ['handoff'],
} as const

export function MunicipalTransferView(props: MunicipalTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
