import { createPattern } from './patterns/Pattern'
import { AccessMatrixView } from './patterns/views/AccessMatrix'

export type { AccessMatrixProps } from './patterns/views/AccessMatrix'

/** Rights and inheritance. */
export const AccessMatrix = createPattern(AccessMatrixView)
