import { createPattern } from './patterns/Pattern'
import { TableRoomSelectorView } from './patterns/views/TableRoomSelector'

export type { TableRoomSelectorProps } from './patterns/views/TableRoomSelector'

/** Premises / Restaurant. */
export const TableRoomSelector = createPattern(TableRoomSelectorView)
