import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitTransferProps = CompositionProps

const definition = {
  name: 'RecruitTransfer',
  group: 'app-recruit',
  title: 'Ownership transfer | Staff selection',
  preset: ['handoff'],
} as const

export function RecruitTransferView(props: RecruitTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
