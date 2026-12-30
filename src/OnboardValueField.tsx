import { createPattern } from './patterns/Pattern'
import { OnboardValueFieldView } from './patterns/views/OnboardValueField'

export type { OnboardValueFieldProps } from './patterns/views/OnboardValueField'

/** Baseline deviation / Staff adaptation. */
export const OnboardValueField = createPattern(OnboardValueFieldView)
