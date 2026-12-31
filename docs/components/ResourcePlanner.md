# ResourcePlanner

Pass resources, slots as shown below. The package exports ResourcePlannerProps for the full input and callback types.

```tsx
import { ResourcePlanner } from 'netaspid-ui-kit'


export const example = <ResourcePlanner resources={["Hall","Desk"]} slots={["11:00","14:00"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly Reservation[]` |
| `defaultValue` | Optional | `readonly Reservation[]` |
| `onChange` | Optional | `((next: readonly Reservation[]) => void)` |
| `resources` | Required | `readonly string[]` |
| `slots` | Required | `readonly string[]` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
