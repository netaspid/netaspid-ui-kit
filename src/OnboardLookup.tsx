import { createPattern } from './patterns/Pattern'
import { OnboardLookupView } from './patterns/views/OnboardLookup'

export type { OnboardLookupProps } from './patterns/views/OnboardLookup'

/** Item lookup / Staff adaptation. */
export const OnboardLookup = createPattern(OnboardLookupView)
