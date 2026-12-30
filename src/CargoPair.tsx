import { createPattern } from './patterns/Pattern'
import { CargoPairView } from './patterns/views/CargoPair'

export type { CargoPairProps } from './patterns/views/CargoPair'

/** Record comparison / Transportation. */
export const CargoPair = createPattern(CargoPairView)
