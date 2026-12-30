import { createPattern } from './patterns/Pattern'
import { StoragePoolView } from './patterns/views/StoragePool'

export type { StoragePoolProps } from './patterns/views/StoragePool'

/** Storage pool. */
export const StoragePool = createPattern(StoragePoolView)
