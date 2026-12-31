# RatingBreakdown

Use the Totals component. Pass label, items as shown below. The package exports RatingBreakdownProps for the full input and callback types.

```tsx
import { RatingBreakdown } from 'netaspid-ui-kit'


export const example = <RatingBreakdown label="Project" items={[{name:"North",value:12},{name:"South",value:6}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((next: string) => void)` |
| `label` | Required | `string` |
| `items` | Required | `readonly { name: string; value: number; }[]` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
