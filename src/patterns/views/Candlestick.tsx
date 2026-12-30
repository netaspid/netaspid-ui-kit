import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderChart } from '../renderers'

/** Candle chart. */
export type CandlestickProps = ActionProps

const definition = {
  name: 'Candlestick',
  group: 'charts',
  title: 'Candle chart',
}

export function CandlestickView(props: CandlestickProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
