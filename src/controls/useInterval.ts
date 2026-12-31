import type { Editable } from '../hooks/types'
import { useValue } from '../hooks/useValue'
import type { Bounds } from './types'
export function useInterval(props: Editable<Bounds>, min: number, max: number) {
  const [bounds, change] = useValue<Bounds>(props, [min, max])
  const start = (e: React.ChangeEvent<HTMLInputElement>) => change([e.target.valueAsNumber, bounds[1]])
  const end = (e: React.ChangeEvent<HTMLInputElement>) => change([bounds[0], e.target.valueAsNumber])
  return { bounds, start, end }
}
