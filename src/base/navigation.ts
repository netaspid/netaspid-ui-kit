/** Keys shared by roving focus and active descendant lists. */
export function nextIndex(
  key: string,
  current: number,
  count: number,
  axis: 'vertical' | 'horizontal' = 'vertical',
) {
  if (!count) return
  if (key === 'Home') return 0
  if (key === 'End') return count - 1
  if (key === (axis === 'vertical' ? 'ArrowDown' : 'ArrowRight')) return (current + 1) % count
  if (key === (axis === 'vertical' ? 'ArrowUp' : 'ArrowLeft')) return (current + count - 1) % count
}
