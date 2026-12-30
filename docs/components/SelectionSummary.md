# SelectionSummary

Outcome of allocation. Pass `rows` with unique IDs. `onChange` reports the active record, selection and view state. `onExport` receives the file name, content and MIME type.

```tsx
import { SelectionSummary } from 'netaspid-ui-kit'

const rows = [
  { id: 'p-1', name: 'Website', stage: 1, owner: 0, amount: 150000, pct: 50, date: 14 },
  { id: 'p-2', name: 'Warehouse', stage: 2, owner: 1, amount: 220000, pct: 80, date: 18 },
  { id: 'p-3', name: 'Office', stage: 0, owner: 2, amount: 90000, pct: 10, date: 21 },
  { id: 'p-4', name: 'Portal', stage: 3, owner: 3, amount: 350000, pct: 100, date: 25 },
]

export const example = (
  <SelectionSummary
    rows={rows}
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state.activeId, state.selectedIds)}
  />
)
```
