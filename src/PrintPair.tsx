import { createPattern } from './patterns/Pattern'
import { PrintPairView } from './patterns/views/PrintPair'

export type { PrintPairProps } from './patterns/views/PrintPair'

/** Record comparison / Printing. */
export const PrintPair = createPattern(PrintPairView)
