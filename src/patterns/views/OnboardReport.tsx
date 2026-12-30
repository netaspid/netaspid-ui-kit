import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardReportProps = CompositionProps & ExportProps

const definition = {
  name: 'OnboardReport',
  group: 'app-onboard',
  title: 'Export report | Staff adaptation',
  preset: ['report'],
} as const

export function OnboardReportView(props: OnboardReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
