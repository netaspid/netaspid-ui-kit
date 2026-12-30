import { createPattern } from './patterns/Pattern'
import { OnboardChecklistView } from './patterns/views/OnboardChecklist'

export type { OnboardChecklistProps } from './patterns/views/OnboardChecklist'

/** Completeness check / Staff adaptation. */
export const OnboardChecklist = createPattern(OnboardChecklistView)
