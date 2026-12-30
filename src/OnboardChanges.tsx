import { createPattern } from './patterns/Pattern'
import { OnboardChangesView } from './patterns/views/OnboardChanges'

export type { OnboardChangesProps } from './patterns/views/OnboardChanges'

/** Change preview / Staff adaptation. */
export const OnboardChanges = createPattern(OnboardChangesView)
