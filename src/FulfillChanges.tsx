import { createPattern } from './patterns/Pattern'
import { FulfillChangesView } from './patterns/views/FulfillChanges'

export type { FulfillChangesProps } from './patterns/views/FulfillChanges'

/** Change preview / Warehouse and equipment. */
export const FulfillChanges = createPattern(FulfillChangesView)
