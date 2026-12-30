import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardTransferProps = CompositionProps

const definition = {
  name: 'OnboardTransfer',
  group: 'app-onboard',
  title: 'Ownership transfer | Staff adaptation',
  preset: ['handoff'],
} as const

export function OnboardTransferView(props: OnboardTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
