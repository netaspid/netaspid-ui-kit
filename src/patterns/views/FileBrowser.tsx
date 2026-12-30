import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** File Manager. */
export type FileBrowserProps = ActionProps

const definition = {
  name: 'FileBrowser',
  group: 'os',
  title: 'File Manager',
}

export function FileBrowserView(props: FileBrowserProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
