import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Delivery of food. Supply a profile with three objects and three stages. */
export type MealReportProps = CompositionProps & ExportProps

const definition = {
  name: 'MealReport',
  group: 'app-meal',
  title: 'Export report | Delivery of food',
  preset: ['report'],
} as const

export function MealReportView(props: MealReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
