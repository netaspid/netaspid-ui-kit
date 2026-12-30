import { createPattern } from './patterns/Pattern'
import { TableSceneView } from './patterns/views/TableScene'

export type { TableSceneProps } from './patterns/views/TableScene'

/** Seating of guests. */
export const TableScene = createPattern(TableSceneView)
