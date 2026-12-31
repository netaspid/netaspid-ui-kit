# FinanceOverview

Financial review. Use Totals with the parameters below. Supply application data and handle the typed callback shown by FinanceOverviewProps.

```tsx
import { FinanceOverview } from 'netaspid-ui-kit'


export const example = <FinanceOverview label="Project" items={[{name:"North",value:12},{name:"South",value:6}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((next: string) => void)` |
| `label` | Required | `string` |
| `items` | Required | `readonly { name: string; value: number; }[]` |

Removed from this component in 1.0 — `initialState`, `onAction`, `options`.

[Migration guide](../migration.md)
