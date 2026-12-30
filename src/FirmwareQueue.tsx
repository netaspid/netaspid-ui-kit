import { createPattern } from './patterns/Pattern'
import { FirmwareQueueView } from './patterns/views/FirmwareQueue'

export type { FirmwareQueueProps } from './patterns/views/FirmwareQueue'

/** Firmware line. */
export const FirmwareQueue = createPattern(FirmwareQueueView)
