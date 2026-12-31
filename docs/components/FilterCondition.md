# FilterCondition

The numerical filter rule. Supply application data and handle the typed callback shown by FilterConditionProps.

```tsx
import { FilterCondition } from 'netaspid-ui-kit'


export const example = <FilterCondition label="Project" options={["First", "Second"]} operators={["=","<"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `Condition` |
| `defaultValue` | Optional | `Condition` |
| `onChange` | Optional | `((next: Condition) => void)` |
| `label` | Required | `string` |
| `options` | Required | `readonly string[]` |
| `operators` | Required | `readonly string[]` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
