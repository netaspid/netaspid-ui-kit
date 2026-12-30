import { createPattern } from './patterns/Pattern'
import { SmartAttributesView } from './patterns/views/SmartAttributes'

export type { SmartAttributesProps } from './patterns/views/SmartAttributes'

/** Disc readings. */
export const SmartAttributes = createPattern(SmartAttributesView)
