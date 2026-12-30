import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Navigation chain. */
export type BreadcrumbsProps = ActionProps

const definition = {
  name: 'Breadcrumbs',
  group: 'navigation',
  title: 'Navigation chain',
}

export function BreadcrumbsView(props: BreadcrumbsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
