import { createPattern } from './patterns/Pattern'
import { ContainerStackView } from './patterns/views/ContainerStack'

export type { ContainerStackProps } from './patterns/views/ContainerStack'

/** Consumption of containers. */
export const ContainerStack = createPattern(ContainerStackView)
