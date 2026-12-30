# RangeSelection

Line range. Set `rows` and zero-based `initialState.first` and `initialState.last`. `selectedIds` includes both endpoints.

```tsx
import { RangeSelection } from 'netaspid-ui-kit'

const rows = [
  { id: 'p-1', name: 'Website', stage: 1, owner: 0, amount: 150000, pct: 50, date: 14 },
  { id: 'p-2', name: 'Warehouse', stage: 2, owner: 1, amount: 220000, pct: 80, date: 18 },
  { id: 'p-3', name: 'Office', stage: 0, owner: 2, amount: 90000, pct: 10, date: 21 },
  { id: 'p-4', name: 'Portal', stage: 3, owner: 3, amount: 350000, pct: 100, date: 25 },
]

export const example = (
  <RangeSelection
    rows={rows}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.activeId, state.selectedIds)}
  />
)
```
