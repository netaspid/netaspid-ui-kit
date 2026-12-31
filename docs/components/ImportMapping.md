# ImportMapping

Field comparison. Use unique string IDs. Pass value or initialState. Replace sort indices with ordered column and direction pairs. Apply onEdit and onDelete in the parent. onExport receives the filtered rows as CSV.

```tsx
import { ImportMapping } from 'netaspid-ui-kit'

const rows = [
  { id: 'm1', name: 'Materials', stage: 1, owner: 0, amount: 25, pct: 50, date: 2 },
  { id: 'm2', name: 'Parts', stage: 0, owner: 1, amount: 0, pct: 0, date: 4 },
]
export const example = <ImportMapping rows={rows} onChange={state => console.log(state.selectedIds)} onEdit={({ after }) => console.log(after)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `rows` | Optional | `readonly GridRecord[]` |
| `initialState` | Optional | `Partial<GridState>` |
| `value` | Optional | `GridState` |
| `onChange` | Optional | `((state: GridState) => void)` |
| `onEdit` | Optional | `((edit: Edit) => void)` |
| `onDelete` | Optional | `((ids: readonly string[]) => void)` |
| `onExport` | Optional | `((file: ExportFile) => void)` |
| `pageSize` | Optional | `number` |
| `label` | Optional | `string` |
| `currency` | Optional | `string` |
| `owners` | Optional | `readonly string[]` |
| `stages` | Optional | `readonly string[]` |
| `history` | Optional | `readonly Edit[]` |
| `onMap` | Optional | `((columns: ReadonlyMap<string, string>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
