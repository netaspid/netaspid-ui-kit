import { createPattern } from './patterns/Pattern'
import { WaterfallView } from './patterns/views/Waterfall'

export type { WaterfallProps } from './patterns/views/Waterfall'

/** Cascade diagram. */
export const Waterfall = createPattern(WaterfallView)
