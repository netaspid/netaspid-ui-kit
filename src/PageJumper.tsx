import { createPattern } from './patterns/Pattern'
import { PageJumperView } from './patterns/views/PageJumper'

export type { PageJumperProps } from './patterns/views/PageJumper'

/** Number crossing. */
export const PageJumper = createPattern(PageJumperView)
