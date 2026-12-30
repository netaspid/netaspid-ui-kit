import { createPattern } from './patterns/Pattern'
import { NestedCommandView } from './patterns/views/NestedCommand'

export type { NestedCommandProps } from './patterns/views/NestedCommand'

/** Intentional actions. */
export const NestedCommand = createPattern(NestedCommandView)
