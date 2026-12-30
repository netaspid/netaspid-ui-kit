import { createPattern } from './patterns/Pattern'
import { ActionTileView } from './patterns/views/ActionTile'

export type { ActionTileProps } from './patterns/views/ActionTile'

/** Action tiles. */
export const ActionTile = createPattern(ActionTileView)
