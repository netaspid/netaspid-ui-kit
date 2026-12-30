import { createPattern } from './patterns/Pattern'
import { WizardView } from './patterns/views/Wizard'

export type { WizardProps } from './patterns/views/Wizard'

/** Master of settings. */
export const Wizard = createPattern(WizardView)
