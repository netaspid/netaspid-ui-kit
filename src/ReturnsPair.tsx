import { createPattern } from './patterns/Pattern'
import { ReturnsPairView } from './patterns/views/ReturnsPair'

export type { ReturnsPairProps } from './patterns/views/ReturnsPair'

/** Record comparison / Reverse logistics. */
export const ReturnsPair = createPattern(ReturnsPairView)
