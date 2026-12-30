import { createPattern } from './patterns/Pattern'
import { UnitMarkView } from './patterns/views/UnitMark'

export type { UnitMarkProps } from './patterns/views/UnitMark'

/** Suffixed number. */
export const UnitMark = createPattern(UnitMarkView)
