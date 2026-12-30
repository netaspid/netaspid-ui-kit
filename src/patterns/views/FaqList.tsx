import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Questions and answers. */
export type FaqListProps = ActionProps

const definition = {
  name: 'FaqList',
  group: 'landing',
  title: 'Questions and answers',
}

export function FaqListView(props: FaqListProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
