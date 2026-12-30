import { createPattern } from './patterns/Pattern'
import { CatalogSortView } from './patterns/views/CatalogSort'

export type { CatalogSortProps } from './patterns/views/CatalogSort'

/** Sorting of extradition. */
export const CatalogSort = createPattern(CatalogSortView)
