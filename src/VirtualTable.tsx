import { createPattern } from './patterns/Pattern'
import { VirtualTableView } from './patterns/views/VirtualTable'

export type { VirtualTableProps } from './patterns/views/VirtualTable'

/** Virtual registry. */
export const VirtualTable = createPattern(VirtualTableView)
