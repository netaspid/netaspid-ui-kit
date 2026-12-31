import type { ReactNode } from 'react'
import type { Bounds } from '../controls/types'
import type { Editable } from '../hooks/types'
import type { geometry } from './geometry'

export interface Series {
  name: string
  values: readonly number[]
  color?: string
}

export interface ChartProps extends Editable<number> {
  label: string
  series: readonly Series[] | { read: readonly number[]; write: readonly number[] }
  labels?: readonly string[]
  unit?: string
  minimum?: number
  maximum?: number
}

export type Plot = ReturnType<typeof geometry> & { active: number }

export type ChartFrameProps = {
  props: ChartProps
  children: (model: Plot) => ReactNode
  axes?: boolean
  validate?: (rows: readonly Series[]) => boolean
}

export type HistogramProps = ChartProps & { bins?: number }

export type DonutProps = ChartProps & { hole?: number; half?: boolean }

export type SankeyProps = ChartProps & { circular?: boolean }

export type ThresholdsProps = ChartProps & { thresholds?: readonly number[] }

export type AnnotationsProps = ChartProps & { notes?: readonly { index: number; text: string }[] }

export type ScatterProps = ChartProps & { radii?: readonly number[] }

export type TimeBrushProps = ChartProps & {
  range?: Bounds
  defaultRange?: Bounds
  onRangeChange?: (bounds: Bounds) => void
}
