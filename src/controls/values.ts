import type { TotalsProps } from './types'
export function totalValue(items: TotalsProps['items']) {
  return items.reduce((sum, item) => sum + item.value, 0)
}

export function orderedKeys(keys: readonly string[], order: readonly string[]) {
  return [...new Set([...order.filter((key) => keys.includes(key)), ...keys])]
}
