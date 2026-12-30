import { createPattern } from './patterns/Pattern'
import { HypervisorView } from './patterns/views/Hypervisor'

export type { HypervisorProps } from './patterns/views/Hypervisor'

/** Virtual machines. */
export const Hypervisor = createPattern(HypervisorView)
