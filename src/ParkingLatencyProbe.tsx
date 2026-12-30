import { createPattern } from './patterns/Pattern'
import { ParkingLatencyProbeView } from './patterns/views/ParkingLatencyProbe'

export type { ParkingLatencyProbeProps } from './patterns/views/ParkingLatencyProbe'

/** Measurement / Parking. */
export const ParkingLatencyProbe = createPattern(ParkingLatencyProbeView)
