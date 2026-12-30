import { createPattern } from './patterns/Pattern'
import { ImportMappingView } from './patterns/views/ImportMapping'

export type { ImportMappingProps } from './patterns/views/ImportMapping'

/** Field comparison. */
export const ImportMapping = createPattern(ImportMappingView)
