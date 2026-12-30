import { createPattern } from './patterns/Pattern'
import { ReturnWizardView } from './patterns/views/ReturnWizard'

export type { ReturnWizardProps } from './patterns/views/ReturnWizard'

/** Return of purchase. */
export const ReturnWizard = createPattern(ReturnWizardView)
