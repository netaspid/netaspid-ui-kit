import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Table of contents. */
export type PageContentsProps = ActionProps

const definition = {
  name: 'PageContents',
  group: 'web',
  title: 'Table of contents',
}

export function PageContentsView(props: PageContentsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
