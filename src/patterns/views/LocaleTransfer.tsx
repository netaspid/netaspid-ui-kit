import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Translations. Supply a profile with three objects and three stages. */
export type LocaleTransferProps = CompositionProps

const definition = {
  name: 'LocaleTransfer',
  group: 'app-locale',
  title: 'Ownership transfer | Translations',
  preset: ['handoff'],
} as const

export function LocaleTransferView(props: LocaleTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
