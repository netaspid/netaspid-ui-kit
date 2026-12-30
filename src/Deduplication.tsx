import { createPattern } from './patterns/Pattern'
import { DeduplicationView } from './patterns/views/Deduplication'

export type { DeduplicationProps } from './patterns/views/Deduplication'

/** Match check. */
export const Deduplication = createPattern(DeduplicationView)
