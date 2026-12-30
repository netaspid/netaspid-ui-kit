import { createPattern } from './patterns/Pattern'
import { ConsentCenterView } from './patterns/views/ConsentCenter'

export type { ConsentCenterProps } from './patterns/views/ConsentCenter'

/** Consent centre. */
export const ConsentCenter = createPattern(ConsentCenterView)
