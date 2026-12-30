import { createPattern } from './patterns/Pattern'
import { OutletTileView } from './patterns/views/OutletTile'

export type { OutletTileProps } from './patterns/views/OutletTile'

/** Smart socket. */
export const OutletTile = createPattern(OutletTileView)
