import { createPattern } from './patterns/Pattern'
import { FileBrowserView } from './patterns/views/FileBrowser'

export type { FileBrowserProps } from './patterns/views/FileBrowser'

/** File Manager. */
export const FileBrowser = createPattern(FileBrowserView)
