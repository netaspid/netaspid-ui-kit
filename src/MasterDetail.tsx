import { createPattern } from './patterns/Pattern'
import { MasterDetailView } from './patterns/views/MasterDetail'

export type { MasterDetailProps } from './patterns/views/MasterDetail'

/** Two related areas. */
export const MasterDetail = createPattern(MasterDetailView)
