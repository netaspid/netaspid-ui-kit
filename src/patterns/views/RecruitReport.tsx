import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitReportProps = CompositionProps & ExportProps

const definition = {
  name: 'RecruitReport',
  group: 'app-recruit',
  title: 'Export report | Staff selection',
  preset: ['report'],
} as const

export function RecruitReportView(props: RecruitReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
