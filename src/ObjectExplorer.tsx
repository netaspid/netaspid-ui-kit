import { createPattern } from './patterns/Pattern'
import { ObjectExplorerView } from './patterns/views/ObjectExplorer'

export type { ObjectExplorerProps } from './patterns/views/ObjectExplorer'

/** Facility inspector. */
export const ObjectExplorer = createPattern(ObjectExplorerView)
