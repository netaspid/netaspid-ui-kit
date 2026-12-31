# PlanComparison

Use the DataGrid component. Pass rows as shown below. The package exports PlanComparisonProps for the full input and callback types.

```tsx
import { PlanComparison } from 'netaspid-ui-kit'


export const example = <PlanComparison rows={[{id:"a",name:"North",amount:40,owner:0,stage:0,date:1,pct:15}]} />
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

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
