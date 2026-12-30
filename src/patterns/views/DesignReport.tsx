import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Designing. Supply a profile with three objects and three stages. */
export type DesignReportProps = CompositionProps & ExportProps

const definition = {
  name: 'DesignReport',
  group: 'app-design',
  title: 'Export report | Designing',
  preset: ['report'],
} as const

export function DesignReportView(props: DesignReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
