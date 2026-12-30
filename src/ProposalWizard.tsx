import { createPattern } from './patterns/Pattern'
import { ProposalWizardView } from './patterns/views/ProposalWizard'

export type { ProposalWizardProps } from './patterns/views/ProposalWizard'

/** Commercial offer. */
export const ProposalWizard = createPattern(ProposalWizardView)
