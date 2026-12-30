import { createPattern } from './patterns/Pattern'
import { SymbolClusterView } from './patterns/views/SymbolCluster'

export type { SymbolClusterProps } from './patterns/views/SymbolCluster'

/** Icon with a sign. */
export const SymbolCluster = createPattern(SymbolClusterView)
