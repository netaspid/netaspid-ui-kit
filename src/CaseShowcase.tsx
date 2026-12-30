import { createPattern } from './patterns/Pattern'
import { CaseShowcaseView } from './patterns/views/CaseShowcase'

export type { CaseShowcaseProps } from './patterns/views/CaseShowcase'

/** Case cover. */
export const CaseShowcase = createPattern(CaseShowcaseView)
