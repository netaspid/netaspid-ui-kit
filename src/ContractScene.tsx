import { createPattern } from './patterns/Pattern'
import { ContractSceneView } from './patterns/views/ContractScene'

export type { ContractSceneProps } from './patterns/views/ContractScene'

/** Reconciliation of treaty wording. */
export const ContractScene = createPattern(ContractSceneView)
