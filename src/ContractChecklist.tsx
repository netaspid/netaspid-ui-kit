import { createPattern } from './patterns/Pattern'
import { ContractChecklistView } from './patterns/views/ContractChecklist'

export type { ContractChecklistProps } from './patterns/views/ContractChecklist'

/** Completeness check / Contracts. */
export const ContractChecklist = createPattern(ContractChecklistView)
