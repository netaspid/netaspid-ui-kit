import { createPattern } from './patterns/Pattern'
import { MuseumShareView } from './patterns/views/MuseumShare'

export type { MuseumShareProps } from './patterns/views/MuseumShare'

/** Metric breakdown / Museum funds. */
export const MuseumShare = createPattern(MuseumShareView)
