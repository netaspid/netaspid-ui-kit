import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Section tree. */
export type TreeNavigationProps = ActionProps

const definition = {
  name: 'TreeNavigation',
  group: 'navigation',
  title: 'Section tree',
}

export function TreeNavigationView(props: TreeNavigationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
