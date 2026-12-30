import { createPattern } from './patterns/Pattern'
import { BulletChartView } from './patterns/views/BulletChart'

export type { BulletChartProps } from './patterns/views/BulletChart'

/** Plan and fact. */
export const BulletChart = createPattern(BulletChartView)
