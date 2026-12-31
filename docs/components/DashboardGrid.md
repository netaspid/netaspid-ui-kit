# DashboardGrid

Pass label, panels as shown below. The package exports DashboardGridProps for the full input and callback types.

```tsx
import { DashboardGrid } from 'netaspid-ui-kit'


export const example = <DashboardGrid label="Project" panels={[{id:"p",title:"North",content:"Notes"},{id:"q",title:"South",content:"Changes"}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly string[]` |
| `defaultValue` | Optional | `readonly string[]` |
| `onChange` | Optional | `((next: readonly string[]) => void)` |
| `label` | Required | `string` |
| `panels` | Required | `readonly Panel[]` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
