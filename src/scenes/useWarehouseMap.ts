import { useValue } from '../hooks/useValue'
import type { WarehouseMapProps } from './types'

export function useWarehouseMap(props: WarehouseMapProps) {
  const [items, change] = useValue(props, [])
  const toggle = (item: { id: string; name: string; quantity: number }) =>
    change(items.map((row) => (row === item ? { ...row, quantity: row.quantity - 1 } : row)))
  return { items, toggle }
}
