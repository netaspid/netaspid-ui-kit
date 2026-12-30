import { createPattern } from './patterns/Pattern'
import { SalonChangesView } from './patterns/views/SalonChanges'

export type { SalonChangesProps } from './patterns/views/SalonChanges'

/** Change preview / Salons and services. */
export const SalonChanges = createPattern(SalonChangesView)
